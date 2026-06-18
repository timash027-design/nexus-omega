import { Router, Request, Response } from "express";
import { db } from "../../db.js";
import { FieldValue } from "firebase-admin/firestore";

const router = Router();

export interface GraphEntity {
  id: string; // e.g. "agent-001", "task-102"
  name: string;
  type: "Agent" | "User" | "Capability" | "Task" | "Goal" | "Document" | "Decision" | "Tool" | "Service" | "Project" | "Knowledge" | "Event";
  properties: Record<string, any>;
  createdAt: any;
  updatedAt: any;
}

export interface GraphRelationship {
  id: string; // generated "from_id:relation:to_id"
  fromId: string;
  toId: string;
  type: "supports" | "depends_on" | "generates" | "executes" | "learned_from" | "caused" | "blocks" | "improves" | "uses" | "owns" | "reports_to" | "belongs_to" | "related_to";
  weight: number; // 0.0 to 1.0
  properties: Record<string, any>;
  createdAt: any;
}

// 1. CREATE/UPDATE ENTITY
router.post("/entity", async (req: Request, res: Response) => {
  try {
    const { id, name, type, properties } = req.body;

    if (!id || !name || !type) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "id, name, and type are required." });
    }

    const validTypes = ["Agent", "User", "Capability", "Task", "Goal", "Document", "Decision", "Tool", "Service", "Project", "Knowledge", "Event"];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: "INVALID_TYPE", message: `Type must be one of: ${validTypes.join(", ")}` });
    }

    const entityData: GraphEntity = {
      id: String(id).trim(),
      name: String(name).trim(),
      type: type as any,
      properties: properties || {},
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };

    await db.collection("graph_entities").doc(entityData.id).set(entityData, { merge: true });

    return res.status(200).json({
      success: true,
      message: `Graph entity ${entityData.id} [${entityData.type}] synchronized successfully.`,
      entity: entityData
    });
  } catch (error: any) {
    console.error("Create graph entity failure:", error);
    return res.status(500).json({ error: "GRAPH_ENTITY_CREATE_ERROR", message: error.message });
  }
});

// 2. CREATE/UPDATE RELATIONSHIP
router.post("/relationship", async (req: Request, res: Response) => {
  try {
    const { fromId, toId, type, weight, properties } = req.body;

    if (!fromId || !toId || !type) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "fromId, toId, and type are required." });
    }

    const relationId = `${fromId}:${type}:${toId}`;

    const relationshipData: GraphRelationship = {
      id: relationId,
      fromId: String(fromId).trim(),
      toId: String(toId).trim(),
      type: type as any,
      weight: weight !== undefined ? Math.max(0.0, Math.min(1.0, Number(weight))) : 1.0,
      properties: properties || {},
      createdAt: FieldValue.serverTimestamp()
    };

    await db.collection("graph_relationships").doc(relationId).set(relationshipData, { merge: true });

    return res.status(200).json({
      success: true,
      message: `Relationship edge [${relationshipData.type}] recorded.`,
      relationship: relationshipData
    });
  } catch (error: any) {
    console.error("Create relationship error:", error);
    return res.status(500).json({ error: "GRAPH_RELATIONSHIP_CREATE_ERROR", message: error.message });
  }
});

// 3. GET ENTITY DETAILS WITH ADJACENT NEIGHBORS
router.get("/entity/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const entitySnap = await db.collection("graph_entities").doc(id).get();
    if (!entitySnap.exists) {
      return res.status(404).json({ error: "NOT_FOUND", message: `Graph element ${id} does not exist.` });
    }

    const entity = entitySnap.data();

    // Fetch outgoing relationships
    const outgoingSnap = await db.collection("graph_relationships").where("fromId", "==", id).get();
    const outgoing: any[] = [];
    outgoingSnap.forEach((doc: any) => outgoing.push(doc.data()));

    // Fetch incoming relationships
    const incomingSnap = await db.collection("graph_relationships").where("toId", "==", id).get();
    const incoming: any[] = [];
    incomingSnap.forEach((doc: any) => incoming.push(doc.data()));

    return res.status(200).json({
      success: true,
      entity,
      relationships: {
        outgoing,
        incoming,
        totalRelations: outgoing.length + incoming.length
      }
    });
  } catch (error: any) {
    console.error("Get graph entity error:", error);
    return res.status(500).json({ error: "GET_ENTITY_ERROR", message: error.message });
  }
});

// 4. PATH ANALYSIS (TRAVERSAL BFS COGNITIVE COMPOSER)
router.get("/path", async (req: Request, res: Response) => {
  try {
    const { startId, endId, maxDepth } = req.query;
    if (!startId || !endId) {
      return res.status(400).json({ error: "MISSING_PARAMS", message: "startId and endId are required queries." });
    }

    const depthLimit = maxDepth ? Math.min(Number(maxDepth), 4) : 3;

    // Load full graph structure locally for BFS computation (efficient for sandbox size graphs)
    const [entitiesSnap, relationsSnap] = await Promise.all([
      db.collection("graph_entities").get(),
      db.collection("graph_relationships").get()
    ]);

    const entitiesMap: Record<string, any> = {};
    entitiesSnap.forEach((doc: any) => {
      entitiesMap[doc.id] = doc.data();
    });

    const adjList: Record<string, Array<{ to: string; type: string; weight: number }>> = {};
    relationsSnap.forEach((doc: any) => {
      const edge = doc.data();
      if (!adjList[edge.fromId]) adjList[edge.fromId] = [];
      adjList[edge.fromId].push({ to: edge.toId, type: edge.type, weight: edge.weight });
    });

    // BFS to find a valid paths
    const queue: Array<{ current: string; path: string[]; relations: string[] }> = [
      { current: String(startId), path: [String(startId)], relations: [] }
    ];
    const visited = new Set<string>();
    const foundPaths: any[] = [];

    while (queue.length > 0) {
      const { current, path, relations } = queue.shift()!;

      if (current === endId) {
        foundPaths.push({
          nodes: path.map(nodeId => entitiesMap[nodeId] || { id: nodeId, name: "Node X", type: "Unknown" }),
          edges: relations,
          length: path.length - 1
        });
        if (foundPaths.length >= 3) break; // limit to 3 alternative paths
        continue;
      }

      visited.add(current);

      if (path.length - 1 < depthLimit) {
        const neighbors = adjList[current] || [];
        for (const neighbor of neighbors) {
          if (!path.includes(neighbor.to)) { // Avoid basic cycles
            queue.push({
              current: neighbor.to,
              path: [...path, neighbor.to],
              relations: [...relations, `${current} --[${neighbor.type}]--> ${neighbor.to}`]
            });
          }
        }
      }
    }

    return res.status(200).json({
      success: true,
      startId,
      endId,
      maxDepthAllowed: depthLimit,
      pathsFoundCount: foundPaths.length,
      paths: foundPaths
    });
  } catch (error: any) {
    console.error("Graph path error:", error);
    return res.status(500).json({ error: "PATH_ANALYSIS_ERROR", message: error.message });
  }
});

// 5. CAUSAL & DEPENDENCY IMPACT ANALYSIS
router.get("/impact", async (req: Request, res: Response) => {
  try {
    const { entityId } = req.query;
    if (!entityId) {
      return res.status(400).json({ error: "MISSING_PARAM", message: "entityId query is required." });
    }

    // Impact analysis does a DFS traversal to find all nodes downstream
    // looking at "depends_on", "blocks", "caused", "uses" edges
    const relationsSnap = await db.collection("graph_relationships").get();
    const relations: any[] = [];
    relationsSnap.forEach((doc: any) => relations.push(doc.data()));

    const outgoingEdgesMap: Record<string, any[]> = {};
    for (const edge of relations) {
      if (!outgoingEdgesMap[edge.fromId]) outgoingEdgesMap[edge.fromId] = [];
      outgoingEdgesMap[edge.fromId].push(edge);
    }

    const affectedNodes = new Set<string>();
    const stack: string[] = [String(entityId)];
    const propagationPaths: Record<string, string> = {};

    while (stack.length > 0) {
      const current = stack.pop()!;
      const outputs = outgoingEdgesMap[current] || [];

      for (const edge of outputs) {
        if (!affectedNodes.has(edge.toId) && edge.toId !== entityId) {
          affectedNodes.add(edge.toId);
          propagationPaths[edge.toId] = `${current} [${edge.type}]`;
          stack.push(edge.toId);
        }
      }
    }

    // Now load entity descriptors
    const entityIds = Array.from(affectedNodes);
    const resolvedNodes: any[] = [];
    
    if (entityIds.length > 0) {
      // Chunk lookups because Firestore only permits in query of 10 items, but simple search handles it nicely
      const entitiesSnap = await db.collection("graph_entities").get();
      entitiesSnap.forEach((doc: any) => {
        if (affectedNodes.has(doc.id)) {
          resolvedNodes.push({
            ...doc.data(),
            triggerCause: propagationPaths[doc.id]
          });
        }
      });
    }

    return res.status(200).json({
      success: true,
      rootEntityId: entityId,
      impactScore: Math.min(1.0, resolvedNodes.length * 0.15),
      riskRating: resolvedNodes.length > 5 ? "HIGH" : resolvedNodes.length > 2 ? "MODERATE" : "LOW",
      cascadeCount: resolvedNodes.length,
      impactedSectors: resolvedNodes
    });
  } catch (error: any) {
    console.error("Impact analysis error:", error);
    return res.status(500).json({ error: "IMPACT_ANALYSIS_ERROR", message: error.message });
  }
});

// 6. EXPAND LOCAL RETRIEVAL CONTEXT
router.get("/context", async (req: Request, res: Response) => {
  try {
    const { seedIds } = req.query;
    let seeds: string[] = [];
    if (seedIds) {
      seeds = String(seedIds).split(",").map(id => id.trim());
    }

    if (seeds.length === 0) {
      // Grab 5 most recently updated entities as default seeds
      const recentEntities = await db.collection("graph_entities")
        .orderBy("updatedAt", "desc")
        .limit(5)
        .get();
      recentEntities.forEach((doc: any) => seeds.push(doc.id));
    }

    if (seeds.length === 0) {
      return res.status(200).json({ success: true, graph: { nodes: [], links: [] } });
    }

    // Extract all relationships involving these seed IDs to form a local subgraph
    const nodesMap: Record<string, any> = {};
    const links: any[] = [];

    const [entitiesSnap, relationsSnap] = await Promise.all([
      db.collection("graph_entities").get(),
      db.collection("graph_relationships").get()
    ]);

    entitiesSnap.forEach((doc: any) => {
      const data = doc.data();
      nodesMap[doc.id] = data;
    });

    relationsSnap.forEach((doc: any) => {
      const edge = doc.data();
      const isFromSeed = seeds.includes(edge.fromId);
      const isToSeed = seeds.includes(edge.toId);
      
      if (isFromSeed || isToSeed) {
        links.push({
          source: edge.fromId,
          target: edge.toId,
          type: edge.type,
          weight: edge.weight
        });
      }
    });

    // Subgraph nodes list: seeds plus direct neighbors
    const subgraphNodeIds = new Set<string>(seeds);
    for (const link of links) {
      subgraphNodeIds.add(link.source);
      subgraphNodeIds.add(link.target);
    }

    const finalNodes = Array.from(subgraphNodeIds).map(id => {
      return nodesMap[id] || { id, name: id, type: "Concept", properties: {} };
    });

    return res.status(200).json({
      success: true,
      seedsUsed: seeds,
      graph: {
        nodes: finalNodes,
        links
      }
    });
  } catch (error: any) {
    console.error("Graph context retrieval error:", error);
    return res.status(500).json({ error: "CONTEXT_RETRIEVAL_ERROR", message: error.message });
  }
});

export default router;
