import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  deleteDoc, 
  updateDoc, 
  query as firestoreQuery, 
  where as firestoreWhere, 
  onSnapshot, 
  serverTimestamp,
  writeBatch
} from "firebase/firestore";
import { db, OperationType, handleFirestoreError } from "./firebase";

// --- ONTOLOGY INTERFACES ---

export interface PropertyDefinition {
  name: string;
  type: "string" | "number" | "boolean" | "date" | "array" | "object";
  required: boolean;
}

export interface RelationDefinition {
  name: string;
  sourceType: string;
  targetType: string;
}

export interface ActionDefinition {
  name: string;
  description?: string;
  parameters?: Record<string, string>;
}

export interface ObjectTypeDefinition {
  name: string;
  description: string;
  properties: PropertyDefinition[];
  relations: RelationDefinition[];
  actions: ActionDefinition[];
}

export interface Metadata {
  createdAt: any;
  updatedAt: any;
  createdBy: string;
  version: number;
}

export interface OntologyObject {
  id: string;
  objectType: string;
  properties: Record<string, any>;
  metadata: Metadata;
}

export interface Relation {
  id: string;
  source: string; // source object ID
  target: string; // target object ID
  relation: string; // relation name, e.g., "executes"
  sourceType?: string;
  targetType?: string;
  probability?: number;
  metadata?: Record<string, any>;
}

export interface Permission {
  role: string;
  action: string;
  objectType: string;
}

// --- CONTEXT & CACHING FOR LOW LATENCY ---
// Keeping local states mirrored reduces latency dynamically for responsive layout actions!
let localObjectsCache: OntologyObject[] = [];
let localRelationsCache: Relation[] = [];
let localTypesCache: ObjectTypeDefinition[] = [];

// --- ONTOLOGY EVENTS SYSTEM ---
export type OntologyEventCallback = (payload: { type: string; objectId?: string; relationId?: string; data?: any }) => void;
class EventSystem {
  private listeners: Record<string, Set<OntologyEventCallback>> = {};

  publish(type: string, payload: { objectId?: string; relationId?: string; data?: any }) {
    const topic = type;
    if (this.listeners[topic]) {
      this.listeners[topic].forEach(cb => cb({ type, ...payload }));
    }
    // Also publish to global wildcard topic
    if (this.listeners["*"]) {
      this.listeners["*"].forEach(cb => cb({ type, ...payload }));
    }
  }

  subscribe(topic: string, callback: OntologyEventCallback) {
    if (!this.listeners[topic]) {
      this.listeners[topic] = new Set();
    }
    this.listeners[topic].add(callback);
    return () => this.unsubscribe(topic, callback);
  }

  unsubscribe(topic: string, callback: OntologyEventCallback) {
    if (this.listeners[topic]) {
      this.listeners[topic].delete(callback);
    }
  }
}
export const OntologyEvents = new EventSystem();

// --- ONTOLOGY REGISTRY ---
export class OntologyRegistry {
  private static typesMap: Map<string, ObjectTypeDefinition> = new Map();

  static registerType(definition: ObjectTypeDefinition) {
    this.typesMap.set(definition.name, definition);
    OntologyEvents.publish("TYPE_REGISTERED", { objectId: definition.name, data: definition });
  }

  static getType(name: string): ObjectTypeDefinition | undefined {
    return this.typesMap.get(name);
  }

  static listTypes(): ObjectTypeDefinition[] {
    return Array.from(this.typesMap.values());
  }

  static async loadTypesAndRegisterFromFirestore() {
    try {
      const snap = await getDocs(collection(db, "ontology_types"));
      if (!snap.empty) {
        snap.forEach(d => {
          const def = d.data() as ObjectTypeDefinition;
          this.registerType(def);
        });
        localTypesCache = this.listTypes();
      } else {
        // Feed recommended mock definition set for NEXUS OMEGA if empty
        await this.seedDefaultOntologyTypes();
      }
    } catch (e) {
      console.warn("OntologyRegistry failed to fetch schemas, fallback to local blueprints", e);
      this.registerLocalDefaultBlueprints();
    }
  }

  private static registerLocalDefaultBlueprints() {
    PRE_DEFINED_SCHEMAS.forEach(def => {
      this.registerType(def);
    });
    localTypesCache = this.listTypes();
  }

  private static async seedDefaultOntologyTypes() {
    console.log("Seeding default ontology types to Firestore...");
    try {
      const batch = writeBatch(db);
      PRE_DEFINED_SCHEMAS.forEach(def => {
        const typeRef = doc(collection(db, "ontology_types"), def.name);
        batch.set(typeRef, def);
        this.registerType(def);
      });
      await batch.commit();
      localTypesCache = this.listTypes();
      console.log("Registered and seeded default NEXUS OMEGA Ontologies.");
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "ontology_types_seed");
    }
  }
}

// --- QUERY ENGINE ---
class QueryBuilder {
  private fromType?: string;
  private whereFilters: Array<{ field: string; value: any }> = [];
  private relationshipTargetId?: string;
  private relationshipName?: string;

  from(objectType: string) {
    this.fromType = objectType;
    return this;
  }

  where(field: string, value: any) {
    this.whereFilters.push({ field, value });
    return this;
  }

  relatedTo(targetId: string, relationName?: string) {
    this.relationshipTargetId = targetId;
    this.relationshipName = relationName;
    return this;
  }

  executeLocal(): OntologyObject[] {
    let list = localObjectsCache;
    if (this.fromType) {
      list = list.filter(o => o.objectType === this.fromType);
    }
    for (const filter of this.whereFilters) {
      list = list.filter(o => o.properties[filter.field] === filter.value);
    }
    if (this.relationshipTargetId) {
      const matchingObjectIds = localRelationsCache
        .filter(r => {
          const isTargetMatch = r.target === this.relationshipTargetId;
          const isRelationMatch = this.relationshipName ? r.relation === this.relationshipName : true;
          return isTargetMatch && isRelationMatch;
        })
        .map(r => r.source);
      
      list = list.filter(o => matchingObjectIds.includes(o.id));
    }
    return list;
  }

  async execute(): Promise<OntologyObject[]> {
    // Attempt local search first for zero-latency UI reactivity
    const cachedResults = this.executeLocal();
    if (cachedResults.length > 0) {
      return cachedResults;
    }

    try {
      let q = firestoreQuery(collection(db, "ontology_objects"));
      if (this.fromType) {
        q = firestoreQuery(collection(db, "ontology_objects"), firestoreWhere("objectType", "==", this.fromType));
      }
      
      const snap = await getDocs(q);
      let objects = snap.docs.map(d => d.data() as OntologyObject);
      
      // Perform manual property and relation filters to support complex chaining in memory
      for (const filter of this.whereFilters) {
        objects = objects.filter(o => o.properties[filter.field] === filter.value);
      }

      if (this.relationshipTargetId) {
        const relq = firestoreQuery(
          collection(db, "ontology_relations"),
          firestoreWhere("target", "==", this.relationshipTargetId)
        );
        const relSnap = await getDocs(relq);
        const matchedSources = relSnap.docs
          .map(d => d.data() as Relation)
          .filter(r => (this.relationshipName ? r.relation === this.relationshipName : true))
          .map(r => r.source);

        objects = objects.filter(o => matchedSources.includes(o.id));
      }

      return objects;
    } catch (e) {
      console.error("QueryEngine execution failed:", e);
      return cachedResults; // fallback to cache
    }
  }
}

export const queryEngine = () => new QueryBuilder();

// --- ONTOLOGY STORE ---
export class OntologyStore {
  
  static async create(objectType: string, properties: Record<string, any>, customId?: string): Promise<OntologyObject> {
    const id = customId || `obj_${Math.random().toString(36).substring(2, 10)}`;
    const newObj: OntologyObject = {
      id,
      objectType,
      properties,
      metadata: {
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: "OP_AETERNUM",
        version: 1
      }
    };

    // Optimistic cache update for immediate latency reduction
    localObjectsCache = [newObj, ...localObjectsCache.filter(o => o.id !== id)];
    OntologyEvents.publish("OBJECT_CREATED", { objectId: id, data: newObj });

    try {
      await setDoc(doc(db, "ontology_objects", id), {
        ...newObj,
        metadata: {
          ...newObj.metadata,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        }
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, `ontology_objects/${id}`);
    }

    return newObj;
  }

  static async update(objectId: string, properties: Record<string, any>): Promise<OntologyObject | null> {
    const existingIdx = localObjectsCache.findIndex(o => o.id === objectId);
    if (existingIdx === -1) return null;

    const currentObj = localObjectsCache[existingIdx];
    const updatedProperties = { ...currentObj.properties, ...properties };
    const updatedObj: OntologyObject = {
      ...currentObj,
      properties: updatedProperties,
      metadata: {
        ...currentObj.metadata,
        updatedAt: new Date().toISOString(),
        version: currentObj.metadata.version + 1
      }
    };

    localObjectsCache[existingIdx] = updatedObj;
    OntologyEvents.publish("OBJECT_UPDATED", { objectId, data: updatedObj });

    try {
      await updateDoc(doc(db, "ontology_objects", objectId), {
        properties: updatedProperties,
        "metadata.updatedAt": serverTimestamp(),
        "metadata.version": updatedObj.metadata.version
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `ontology_objects/${objectId}`);
    }

    return updatedObj;
  }

  static async delete(objectId: string): Promise<boolean> {
    localObjectsCache = localObjectsCache.filter(o => o.id !== objectId);
    // Also prune relations locally
    localRelationsCache = localRelationsCache.filter(r => r.source !== objectId && r.target !== objectId);

    OntologyEvents.publish("OBJECT_DELETED", { objectId });

    try {
      await deleteDoc(doc(db, "ontology_objects", objectId));
      
      // Also delete relations involving this object from DB
      const sourceRelSnap = await getDocs(
        firestoreQuery(collection(db, "ontology_relations"), firestoreWhere("source", "==", objectId))
      );
      sourceRelSnap.forEach(async (d) => {
        await deleteDoc(doc(db, "ontology_relations", d.id));
      });

      const targetRelSnap = await getDocs(
        firestoreQuery(collection(db, "ontology_relations"), firestoreWhere("target", "==", objectId))
      );
      targetRelSnap.forEach(async (d) => {
        await deleteDoc(doc(db, "ontology_relations", d.id));
      });

      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `ontology_objects/${objectId}`);
      return false;
    }
  }

  // --- RELATION ENGINE MECHANICS ---
  static async addRelation(sourceId: string, targetId: string, relationName: string, sourceType?: string, targetType?: string, probability?: number, metadata?: Record<string, any>): Promise<Relation> {
    const id = `rel_${sourceId}_${relationName}_${targetId}`;
    const newRel: Relation = { id, source: sourceId, target: targetId, relation: relationName, sourceType, targetType, probability, metadata };

    localRelationsCache = [newRel, ...localRelationsCache.filter(r => r.id !== id)];
    OntologyEvents.publish("RELATION_ADDED", { relationId: id, data: newRel });

    try {
      await setDoc(doc(db, "ontology_relations", id), newRel);
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, `ontology_relations/${id}`);
    }

    return newRel;
  }

  static async removeRelation(relationId: string): Promise<boolean> {
    localRelationsCache = localRelationsCache.filter(r => r.id !== relationId);
    OntologyEvents.publish("RELATION_REMOVED", { relationId });

    try {
      await deleteDoc(doc(db, "ontology_relations", relationId));
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `ontology_relations/${relationId}`);
      return false;
    }
  }

  // Real-time synchronization stream setup (allows zero loading state for components)
  static sync(onSyncComplete?: () => void) {
    const unsubscribeObj = onSnapshot(collection(db, "ontology_objects"), (snap) => {
      const list: OntologyObject[] = [];
      snap.forEach(d => list.push(d.data() as OntologyObject));
      localObjectsCache = list;
      OntologyEvents.publish("OBJECTS_SYNCED", { data: list });
      if (onSyncComplete) onSyncComplete();
    }, (err) => {
      console.error("Realtime object sync error:", err);
    });

    const unsubscribeRel = onSnapshot(collection(db, "ontology_relations"), (snap) => {
      const list: Relation[] = [];
      snap.forEach(d => list.push(d.data() as Relation));
      localRelationsCache = list;
      OntologyEvents.publish("RELATIONS_SYNCED", { data: list });
    }, (err) => {
      console.error("Realtime relation sync error:", err);
    });

    return () => {
      unsubscribeObj();
      unsubscribeRel();
    };
  }

  static getLocalObjects() {
    return localObjectsCache;
  }

  static getLocalRelations() {
    return localRelationsCache;
  }

  // Seed default visual records if databases are fully empty
  static async seedObjectSandbox() {
    if (localObjectsCache.length > 0) return;
    console.log("Seeding Sandbox Objects and Relations to Firestore...");

    try {
      const r01 = await this.create("Agent", {
        name: "Omniscient-Oracle-01",
        status: "ACTIVE",
        confidence: 0.99,
        backstory: "Supreme system OSINT analyzer capturing grid telemetries."
      }, "agent-oracle");

      const t01 = await this.create("Task", {
        title: "Analyze Quebec Energy Grid Load",
        status: "IN_PROGRESS",
        priority: "HIGH"
      }, "task-01");

      const p01 = await this.create("Project", {
        name: "NEXUS-THERMAL-OPTIMIZER",
        category: "Energy Grid",
        budget: 450000
      }, "project-thermal");

      const m01 = await this.create("Memory", {
        key: "baseline-quebec-load",
        content: "Quebec energy load stabilizes around 18.5GW baseline.",
        type: "semantic"
      }, "memory-01");

      const g01 = await this.create("Goal", {
        name: "Optimize Grid Loss By 12.3%",
        status: "ACTIVE",
        targetDate: "2026-12-31"
      }, "goal-01");

      // Set up the Knowledge Graph Integration
      // Agent -- executes --> Task
      await this.addRelation(r01.id, t01.id, "executes", "Agent", "Task");
      // Task -- belongsTo --> Project
      await this.addRelation(t01.id, p01.id, "belongsTo", "Task", "Project");
      // Project -- owns --> Memory
      await this.addRelation(p01.id, m01.id, "owns", "Project", "Memory");
      // Goal -- belongsTo --> Project
      await this.addRelation(g01.id, p01.id, "belongsTo", "Goal", "Project");

      console.log("Seeded default Sandbox Knowledge Graph Relations.");
    } catch (e) {
      console.error("Failed to seed dynamic object records:", e);
    }
  }
}

// --- ACTIONS ENGINE HANDLERS ---
export const executeOntologyAction = async (objectId: string, actionName: string): Promise<any> => {
  const currentObj = localObjectsCache.find(o => o.id === objectId);
  if (!currentObj) throw new Error("Object not found in local cache.");

  // Dispatch formal state changes based on entity type and action matching
  const type = currentObj.objectType;
  console.log(`Executing Ontology Action [${actionName}] on [${type}:${objectId}]`);

  let updatedProps: Record<string, any> = {};
  let alertMessage = "";

  if (type === "Agent") {
    if (actionName === "terminate") {
      updatedProps = { status: "TERMINATED", confidence: 0.0 };
      alertMessage = `Agent [${currentObj.properties.name}] has been gracefully terminated.`;
    } else if (actionName === "pause") {
      updatedProps = { status: "PAUSED" };
      alertMessage = `Agent [${currentObj.properties.name}] state set to PAUSED.`;
    } else if (actionName === "resume") {
      updatedProps = { status: "ACTIVE", confidence: 0.95 };
      alertMessage = `Agent [${currentObj.properties.name}] re-initialized and set to ACTIVE.`;
    } else if (actionName === "spawn") {
      updatedProps = { status: "ACTIVE", confidence: 0.99 };
      alertMessage = `Agent [${currentObj.properties.name}] spawned in high-density grid matrix.`;
    }
  } else if (type === "Task") {
    if (actionName === "complete") {
      updatedProps = { status: "COMPLETED" };
      alertMessage = `Task "${currentObj.properties.title}" flagged as COMPLETED. State synced.`;
    } else if (actionName === "assign") {
      updatedProps = { status: "IN_PROGRESS" };
      alertMessage = `Task "${currentObj.properties.title}" assigned to matrix grid.`;
    }
  } else if (type === "Project") {
    if (actionName === "initialize") {
      updatedProps = { status: "ACTIVE" };
      alertMessage = `Project "${currentObj.properties.name}" is now fully INITIALIZED.`;
    } else if (actionName === "archive") {
      updatedProps = { status: "ARCHIVED" };
      alertMessage = `Project "${currentObj.properties.name}" has been safely archived.`;
    }
  }

  if (Object.keys(updatedProps).length > 0) {
    await OntologyStore.update(objectId, updatedProps);
  }

  OntologyEvents.publish("ACTION_EXECUTED", { 
    objectId, 
    data: { actionName, alert: alertMessage, properties: updatedProps } 
  });

  return { success: true, alert: alertMessage, properties: updatedProps };
};

// --- PRE-REGISTERED TYPE SCHEMAS FOR NEXUS OMEGA ---

export const PRE_DEFINED_SCHEMAS: ObjectTypeDefinition[] = [
  {
    name: "Agent",
    description: "Sovereign cognitive entity performing simulations and calculations.",
    properties: [
      { name: "name", type: "string", required: true },
      { name: "status", type: "string", required: true },
      { name: "confidence", type: "number", required: true },
      { name: "backstory", type: "string", required: false }
    ],
    relations: [
      { name: "executes", sourceType: "Agent", targetType: "Task" }
    ],
    actions: [
      { name: "spawn", description: "Spin up a new instances of this cognitive agent." },
      { name: "terminate", description: "Safely shutdown active node loops." },
      { name: "pause", description: "Halt calculations without state decay." },
      { name: "resume", description: "Revive active operations and link telemetry." }
    ]
  },
  {
    name: "Task",
    description: "Action node that details strategic micro-objectives.",
    properties: [
      { name: "title", type: "string", required: true },
      { name: "status", type: "string", required: true },
      { name: "priority", type: "string", required: true }
    ],
    relations: [
      { name: "belongsTo", sourceType: "Task", targetType: "Project" }
    ],
    actions: [
      { name: "assign", description: "Associate task logic with available agent channels." },
      { name: "complete", description: "Validate task fulfillment under safety gates." }
    ]
  },
  {
    name: "Project",
    description: "High-level goal collection with budget constraints.",
    properties: [
      { name: "name", type: "string", required: true },
      { name: "category", type: "string", required: true },
      { name: "budget", type: "number", required: false }
    ],
    relations: [
      { name: "owns", sourceType: "Project", targetType: "Memory" }
    ],
    actions: [
      { name: "initialize", description: "Spin up sub-dependencies and allocate budget assets." },
      { name: "archive", description: "Conclude active iterations and backup knowledge clusters." }
    ]
  },
  {
    name: "Goal",
    description: "Multi-horizon strategic target mapping.",
    properties: [
      { name: "name", type: "string", required: true },
      { name: "status", type: "string", required: true },
      { name: "targetDate", type: "string", required: false }
    ],
    relations: [
      { name: "belongsTo", sourceType: "Goal", targetType: "Project" }
    ],
    actions: [
      { name: "achieve", description: "Certify target completion metrics." }
    ]
  },
  {
    name: "Memory",
    description: "Semantic or episodic state recorded dynamically by agents.",
    properties: [
      { name: "key", type: "string", required: true },
      { name: "content", type: "string", required: true },
      { name: "type", type: "string", required: true }
    ],
    relations: [
      { name: "references", sourceType: "Memory", targetType: "Knowledge" }
    ],
    actions: [
      { name: "recall", description: "Bring back record contents with precision." },
      { name: "consolidate", description: "Merge with overlapping knowledge structures." }
    ]
  },
  {
    name: "Knowledge",
    description: "Processed cluster of factual and predictive insights.",
    properties: [
      { name: "topic", type: "string", required: true },
      { name: "density", type: "number", required: true }
    ],
    relations: [
      { name: "validates", sourceType: "Knowledge", targetType: "Research" }
    ],
    actions: [
      { name: "index", description: "Integrate topic inside vector search engine." },
      { name: "expand", description: "Run deep research loops to double knowledge density." }
    ]
  },
  {
    name: "Research",
    description: "Deep analytics results addressing infrastructure threats.",
    properties: [
      { name: "title", type: "string", required: true },
      { name: "status", type: "string", required: true },
      { name: "conclusions", type: "string", required: false }
    ],
    relations: [],
    actions: [
      { name: "publish", description: "Expose research findings to the user interface." }
    ]
  },
  {
    name: "Tool",
    description: "Executable software/hardware helper logic.",
    properties: [
      { name: "name", type: "string", required: true },
      { name: "isActive", type: "boolean", required: true },
      { name: "impact", type: "string", required: false }
    ],
    relations: [],
    actions: [
      { name: "execute", description: "Run micro-code block instructions." },
      { name: "toggle", description: "Invert tool active constraints." }
    ]
  },
  {
    name: "Simulation",
    description: "Risk assessment scenario run under sandbox bounds.",
    properties: [
      { name: "scenario", type: "string", required: true },
      { name: "load", type: "number", required: true },
      { name: "temperature", type: "number", required: true }
    ],
    relations: [],
    actions: [
      { name: "trigger", description: "Begin chaotic injection analysis." },
      { name: "calibrate", description: "Align baseline variables to real numbers." }
    ]
  }
];
