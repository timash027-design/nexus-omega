import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Plus, Trash2, Tag, BookOpen, User, Briefcase, Zap } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface OntologyNode {
  id: string;
  name: string;
  type: 'Person' | 'Project' | 'Agent' | 'Knowledge' | 'Mission';
  description: string;
}

interface OntologyEdge {
  id: string;
  source: string;
  relation: 'WORKS_ON' | 'KNOWS' | 'GENERATED' | 'DEPENDS_ON';
  target: string;
}

export const FoundryOntologyStudio: React.FC = () => {
  const [nodes, setNodes] = useState<OntologyNode[]>([]);
  const [edges, setEdges] = useState<OntologyEdge[]>([]);

  // Create node form state
  const [nodeName, setNodeName] = useState('');
  const [nodeType, setNodeType] = useState<'Person' | 'Project' | 'Agent' | 'Knowledge' | 'Mission'>('Project');
  const [nodeDesc, setNodeDesc] = useState('');

  // Create edge state
  const [edgeSource, setEdgeSource] = useState('');
  const [edgeRelation, setEdgeRelation] = useState<'WORKS_ON' | 'KNOWS' | 'GENERATED' | 'DEPENDS_ON'>('WORKS_ON');
  const [edgeTarget, setEdgeTarget] = useState('');

  // Sync Nodes & Edges from Firestore
  useEffect(() => {
    const unsubNodes = onSnapshot(collection(db, 'foundry_ontology_nodes'), (snap) => {
      const items: OntologyNode[] = [];
      snap.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() } as OntologyNode);
      });
      if (items.length === 0) {
        seedDefaultOntology();
      } else {
        setNodes(items);
      }
    });

    const unsubEdges = onSnapshot(collection(db, 'foundry_ontology_edges'), (snap) => {
      const items: OntologyEdge[] = [];
      snap.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() } as OntologyEdge);
      });
      setEdges(items);
    });

    return () => {
      unsubNodes();
      unsubEdges();
    };
  }, []);

  const seedDefaultOntology = async () => {
    const defaultNodes: OntologyNode[] = [
      { id: 'on-1', name: 'Tim Ash', type: 'Person', description: 'NEXUS Supreme Principal Architect' },
      { id: 'on-2', name: 'SecurityAgent', type: 'Agent', description: 'NLP Guardrail Audit Agent' },
      { id: 'on-3', name: 'Thermal Mitigation Loop', type: 'Project', description: 'Optimize L7 node profiles' },
      { id: 'on-4', name: 'GDPR ex-post guidelines', type: 'Knowledge', description: 'Article 89.2 security parameters' }
    ];

    for (const n of defaultNodes) {
      await setDoc(doc(db, 'foundry_ontology_nodes', n.id), {
        name: n.name,
        type: n.type,
        description: n.description,
        timestamp: serverTimestamp()
      });
    }

    const defaultEdges: OntologyEdge[] = [
      { id: 'oe-1', source: 'Tim Ash', relation: 'WORKS_ON', target: 'Thermal Mitigation Loop' },
      { id: 'oe-2', source: 'SecurityAgent', relation: 'DEPENDS_ON', target: 'GDPR ex-post guidelines' }
    ];

    for (const e of defaultEdges) {
      await setDoc(doc(db, 'foundry_ontology_edges', e.id), {
        source: e.source,
        relation: e.relation,
        target: e.target,
        timestamp: serverTimestamp()
      });
    }
  };

  const handleCreateNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeName.trim()) return;

    const id = `node-${Date.now()}`;
    await setDoc(doc(db, 'foundry_ontology_nodes', id), {
      name: nodeName,
      type: nodeType,
      description: nodeDesc || 'Axiomatic semantic definition node',
      timestamp: serverTimestamp()
    });

    setNodeName('');
    setNodeDesc('');
  };

  const handleCreateEdge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!edgeSource || !edgeTarget) return;

    const id = `edge-${Date.now()}`;
    await setDoc(doc(db, 'foundry_ontology_edges', id), {
      source: edgeSource,
      relation: edgeRelation,
      target: edgeTarget,
      timestamp: serverTimestamp()
    });

    setEdgeSource('');
    setEdgeTarget('');
  };

  const handleDeleteNode = async (id: string) => {
    await deleteDoc(doc(db, 'foundry_ontology_nodes', id));
  };

  const handleDeleteEdge = async (id: string) => {
    await deleteDoc(doc(db, 'foundry_ontology_edges', id));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ENTITY BUILDERS */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-6">
          {/* Node formulation */}
          <form onSubmit={handleCreateNode} className="space-y-3 font-mono text-[11px]">
            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
              <Plus size={14} /> DEFINE ONTOLOGY ENTITY
            </h3>
            
            <div className="space-y-1">
              <label className="text-slate-500 uppercase tracking-wider block">Entity Name / Title</label>
              <input 
                type="text" 
                required 
                value={nodeName} 
                onChange={e => setNodeName(e.target.value)}
                placeholder="e.g., Project Overlord" 
                className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#00f0ff]/50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-500 uppercase tracking-wider block">Ontological Class Type</label>
              <select 
                value={nodeType} 
                onChange={e => setNodeType(e.target.value as any)}
                className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#00f0ff]/50"
              >
                <option value="Person">Person (Human Actor)</option>
                <option value="Project">Project (Strategic Initiative)</option>
                <option value="Agent">Agent (Autonomous Swarm Role)</option>
                <option value="Knowledge">Knowledge (Standard Codex)</option>
                <option value="Mission">Mission (Asymmetrical Task Graph)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-500 uppercase tracking-wider block">Brief Lexicon Description</label>
              <input 
                type="text" 
                value={nodeDesc} 
                onChange={e => setNodeDesc(e.target.value)}
                placeholder="Axiomatic properties..." 
                className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#00f0ff]/50"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all"
            >
              REGISTER ONTOLOGICAL TERM
            </button>
          </form>

          {/* Relationship form */}
          <form onSubmit={handleCreateEdge} className="space-y-3 font-mono text-[11px] pt-4 border-t border-white/5">
            <h3 className="text-xs font-black tracking-widest text-purple-400 uppercase flex items-center gap-2">
              <Share2 size={14} /> DEFINE RELATIONSHIP LINK
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <select 
                required
                value={edgeSource}
                onChange={e => setEdgeSource(e.target.value)}
                className="bg-black/60 border border-white/10 rounded-lg px-2 py-1.5 text-[10px] text-white outline-none focus:border-purple-500/50"
              >
                <option value="">-- Source --</option>
                {nodes.map(n => <option key={n.id} value={n.name}>{n.name}</option>)}
              </select>

              <select 
                value={edgeRelation}
                onChange={e => setEdgeRelation(e.target.value as any)}
                className="bg-black/60 border border-white/10 rounded-lg px-2 py-1.5 text-[10px] text-white outline-none focus:border-purple-500/50"
              >
                <option value="WORKS_ON">WORKS_ON</option>
                <option value="KNOWS">KNOWS</option>
                <option value="GENERATED">GENERATED</option>
                <option value="DEPENDS_ON">DEPENDS_ON</option>
              </select>

              <select 
                required
                value={edgeTarget}
                onChange={e => setEdgeTarget(e.target.value)}
                className="bg-black/60 border border-white/10 rounded-lg px-2 py-1.5 text-[10px] text-white outline-none focus:border-purple-500/50"
              >
                <option value="">-- Target --</option>
                {nodes.filter(n => n.name !== edgeSource).map(n => <option key={n.id} value={n.name}>{n.name}</option>)}
              </select>
            </div>

            <button 
              type="submit"
              className="w-full bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all"
            >
              BIND ENTERPRISE RELATIONSHIP
            </button>
          </form>
        </div>

        {/* MAPPING INTERFACE GRID */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[400px]">
          <div>
            <h4 className="text-xs font-black tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
              <Zap size={14} className="text-amber-400" />
              ONTOLOGY LEXICON GRAPH
            </h4>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
              {nodes.map((n) => (
                <div key={n.id} className="p-2 bg-black/40 border border-white/5 rounded-lg flex items-center justify-between font-mono text-[9px]">
                  <div className="truncate">
                    <div className="flex items-center gap-1">
                      {n.type === 'Person' && <User size={10} className="text-[#00f0ff]" />}
                      {n.type === 'Project' && <Briefcase size={10} className="text-emerald-400" />}
                      {n.type === 'Agent' && <Tag size={10} className="text-[#00f0ff]" />}
                      {n.type === 'Knowledge' && <BookOpen size={10} className="text-purple-400" />}
                      <span className="text-slate-200 font-bold">{n.name}</span>
                    </div>
                    <span className="text-slate-600 font-bold uppercase block text-[7px]">{n.type}</span>
                  </div>
                  <button onClick={() => handleDeleteNode(n.id)} className="text-slate-700 hover:text-red-400">
                    <Trash2 size={10} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-4">
            <h5 className="text-[10px] font-black tracking-wider text-slate-500 uppercase mb-3">SEMANTIC EDGES (RELATIONSHIPS)</h5>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto custom-scrollbar">
              {edges.length === 0 ? (
                <div className="text-[9px] font-mono text-slate-600 italic">No relations mapped. Formulate relations to view edges.</div>
              ) : (
                edges.map((e) => (
                  <div key={e.id} className="p-2 bg-white/[0.01] border border-white/5 rounded-lg flex items-center justify-between font-mono text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-300 font-semibold">{e.source}</span>
                      <span className="bg-purple-500/15 border border-purple-500/25 text-purple-400 font-bold text-[8px] py-0.5 px-2 rounded-full uppercase">{e.relation}</span>
                      <span className="text-[#00f0ff] font-semibold">{e.target}</span>
                    </div>
                    <button onClick={() => handleDeleteEdge(e.id)} className="text-slate-700 hover:text-red-400">
                      <Trash2 size={10} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
