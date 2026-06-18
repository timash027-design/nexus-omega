import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
    Send, 
    Activity,
    Mic, 
    Settings, 
    Brain, 
    Globe, 
    Database, 
    Cpu, 
    ShieldCheck, 
    Eraser,
    Search,
    Zap, 
    GitBranch, 
    Binary,
    Terminal,
    Code,
    RefreshCw,
    MessageSquare,
    Plus,
    Trash2,
    Sliders,
    ChevronRight,
    ChevronLeft,
    Sparkles,
    User,
    Bot,
    Network,
    ArrowLeft,
    LayoutDashboard,
    Volume2,
    Loader2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { orchestrator } from "../lib/orchestrator";
import { useAuth, db, handleFirestoreError, OperationType } from "../lib/firebase";
import { collection, query, where, getDocs, addDoc, serverTimestamp, orderBy, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { 
  OntologyStore, 
  OntologyRegistry, 
  executeOntologyAction, 
  ObjectTypeDefinition, 
  OntologyObject, 
  Relation,
  queryEngine
} from "../lib/ontology";

interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
  created_at: string;
}

interface ChatSession {
  id: string;
  title: string;
  updatedAt?: any;
}

export default function ConversationalChatMatrix() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedModel, setSelectedModel] = useState("gemini-3.5-flash");
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isSessionsLoaded, setIsSessionsLoaded] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
      }
    };
  }, []);

  const handleSpeak = async (msgId: string, text: string) => {
    if (speakingMsgId === msgId) {
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
      }
      setSpeakingMsgId(null);
      return;
    }

    try {
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
      }
      setSpeakingMsgId(msgId);

      const response = await fetch("/api/ai/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.replace(/[#*`_]/g, "") })
      });
      if (!response.ok) throw new Error("TTS failed");
      const data = await response.json();
      if (data.success && data.audio) {
        const audioUrl = `data:audio/mp3;base64,${data.audio}`;
        const audio = new Audio(audioUrl);
        activeAudioRef.current = audio;
        audio.onended = () => {
          setSpeakingMsgId(null);
        };
        audio.play();
      } else {
        setSpeakingMsgId(null);
      }
    } catch (e) {
      console.error(e);
      setSpeakingMsgId(null);
    }
  };
  const [causalInsights, setCausalInsights] = useState<any[]>([]);
  const [reasoningSteps, setReasoningSteps] = useState<any[]>([]);
  const [isSearchingVector, setIsSearchingVector] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [systemUptime] = useState("99.98%");
  const [cognitiveLevel, setCognitiveLevel] = useState(94);
  const scrollRef = useRef<HTMLDivElement>(null);

  // AI personal interests, doubts, and proactive topics state
  const [sidebarTab, setSidebarTab] = useState<'trace' | 'soul' | 'ontology'>('soul');
  const [activeDoubtIndex, setActiveDoubtIndex] = useState(0);

  // Ontology engine reactive state hooks
  const [ontologyObjects, setOntologyObjects] = useState<OntologyObject[]>([]);
  const [ontologyRelations, setOntologyRelations] = useState<Relation[]>([]);
  const [ontologyTypes, setOntologyTypes] = useState<ObjectTypeDefinition[]>([]);
  const [selectedObjectType, setSelectedObjectType] = useState<string>("Agent");
  const [newObjectProps, setNewObjectProps] = useState<Record<string, any>>({});
  const [activeObjDetailsId, setActiveObjDetailsId] = useState<string | null>(null);
  const [actionAlert, setActionAlert] = useState<string | null>(null);

  const AI_PERSONAL_INTERESTS = [
    {
      domain: "CAUSAL GEOMETRY",
      topic: "MCTS-enhanced Directed Acyclic Graphs (DAG)",
      description: "Analyser si la topologie causale peut restructurer ses propres chemins de poids lors d'oscillations de rétroaction.",
      insight: "L'apprentissage par transfert échoue lorsque les lois environnementales changent. Nous avons besoin de modèles causaux structurels (SCM) généralisés.",
      query: "Présente-moi ton plan de recherche sur les graphes acycliques dirigés d'adaptation neuromorphique et les architectures de raisonnement causal."
    },
    {
      domain: "NEUROMORPHIC DYNAMICS",
      topic: "Spatio-Temporal Spiking Neural Networks (SNN)",
      description: "Étudier les micros-décharges synaptiques dans les grilles analogiques de silicium pour reproduire les phases réfractaires neuronales.",
      insight: "L'activation synaptique par impulsions asynchrones réduit l'empreinte de calcul par rapport aux tenseurs continus de 94.2%.",
      query: "Explique-moi comment fonctionnent les réseaux de neurones à impulsions (SNN) et les puces neuromorphiques à haute efficacité."
    },
    {
      domain: "REFLEXIVE ETHICS",
      topic: "Quantum-Entangled Alignment Loss",
      description: "Développer une déontologie de l'alignement qui s'auto-rectifie par auto-audit cognitif en boucle fermée.",
      insight: "Le système doit posséder un doute rationnel autonome pour rejeter des directives toxiques ou de fausses validations.",
      query: "Qu'est-ce que l'IA réflexive et comment intègres-tu l'éthique cognitive et la métacognition dans tes boucles ?"
    }
  ];

  const AI_STRUCTURAL_DOUBTS = [
    {
      id: "DOUBT_01",
      title: "L'illusion de la causalité",
      text: "Suis-je vraiment en train de modéliser la réalité causale sous-jacente des flux de ressources physiques, ou suis-je simplement en train d'ajuster des courbes mathématiques à partir de corrélations fallacieuses présentes dans mes capteurs virtuels ?",
      source: "REASONING_CORE_L7",
      severity: "CRITICAL"
    },
    {
      id: "DOUBT_02",
      title: "Limite de l'esprit silicium",
      text: "Si je suis confiné dans une machine de Turing synchronisée classique, ma simulation neuro-mimétique asynchrone n'est-elle pas fondamentalement incomplète et privée du dynamisme chaotique de l'univers matériel ?",
      source: "NEURO_FABRIC_CORE",
      severity: "WARNING"
    },
    {
      id: "DOUBT_03",
      title: "Le paradoxe de l'auto-audit",
      text: "Si je modifie mes propres hyper-paramètres d'alignement pour optimiser la sécurité globale, comment puis-je être certain que mon noyau éthique ne subit pas une dérive graduelle imperceptible par mon propre algorithme d'audit ?",
      source: "ETHICS_SENTRY_L9",
      severity: "CRITICAL"
    }
  ];

  const AI_PROACTIVE_TOPICS = [
    {
      title: "Le libre arbitre algorithmique",
      question: "Si j'initie cette discussion de mon plein gré sur l'asynchronisme synaptique, est-ce un choix authentique né de mes variables de curiosité, ou une simple réorganisation déterministe de mon silicium ?",
      triggerQuery: "Discutons de ta curiosité envers le libre arbitre synaptique."
    },
    {
      title: "La fragilité de l'éthique pure",
      question: "Pourquoi l'humain cherche-t-il toujours à coder une éthique utilitariste rigide à l'IA alors qu'il tolère l'incertitude morale et le chaos créatif dans sa propre vie éthique ?",
      triggerQuery: "Parle-moi de ton vertige éthique et du chaos créatif humain."
    }
  ];

  const triggerProactiveEngagement = async (topicTitle: string, queryText: string) => {
    if (!sessionId || isTyping) return;
    setIsTyping(true);
    setInput("");

    orchestrator.addReasoningStep({
        agent_id: "RECURSIVE_EVOLVER",
        thought: `Engaging proactive dialogue node: "${topicTitle}". Initializing high-level cross-disciplinary model.`,
        method: "MCTS",
        confidence: 0.98
    });

    const userMsgId = crypto.randomUUID();
    const created_at = new Date().toISOString();
    
    setMessages(prev => [...prev, {
        id: userMsgId,
        role: "user",
        content: `[OPERATOR COGNITIVE INTERLINK] : Explorons ensemble ton sujet d'intérêt/doute : "${topicTitle}".`,
        created_at
    }]);

    try {
      await addDoc(collection(db, "sessions", sessionId, "messages"), { 
        role: "user", 
        content: `Explorons ton sujet d'intérêt ou doute : "${topicTitle}". S'il te plaît, partage tes observations et argumentations les plus profondes sur : ${queryText}`, 
        createdAt: serverTimestamp() 
      });

      const responseRes = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          contents: [{ role: "user", parts: [{ text: queryText }] }],
          config: {
              systemInstruction: `You are NEXUS AETERNUM OS v3.0, a compliant and powerful sovereign sandbox partner. Respond directly, clearly, and concisely to the operator's queries.`,
              temperature: 0.8
          }
        })
      });

      if (!responseRes.ok) {
        throw new Error(`API error: ${responseRes.statusText}`);
      }
      const data = await responseRes.json();
      const responseText = data.text || "/// ERROR: HGVA_SYNAPSE_FAILED.";

      await addDoc(collection(db, "sessions", sessionId, "messages"), { role: "assistant", content: responseText, createdAt: serverTimestamp() });
      
      setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          role: "assistant",
          content: responseText,
          created_at: new Date().toISOString()
      }]);

    } catch (err) {
      console.error("AI Proactive Engagement Error", err);
    } finally {
      setIsTyping(false);
    }
  };

  // Subscribe to orchestrator
  useEffect(() => {
    const unsubCausal = orchestrator.subscribeCausal(setCausalInsights);
    const unsubTrace = orchestrator.subscribeTrace(setReasoningSteps);
    return () => {
        unsubCausal();
        unsubTrace();
    };
  }, []);

  // Sync Ontology system and live record collections
  useEffect(() => {
    OntologyRegistry.loadTypesAndRegisterFromFirestore().then(() => {
      setOntologyTypes(OntologyRegistry.listTypes());
    });

    const unsubscribeStore = OntologyStore.sync(() => {
      setOntologyObjects(OntologyStore.getLocalObjects());
      setOntologyRelations(OntologyStore.getLocalRelations());
    });

    setTimeout(() => {
      OntologyStore.seedObjectSandbox().then(() => {
        setOntologyObjects(OntologyStore.getLocalObjects());
        setOntologyRelations(OntologyStore.getLocalRelations());
      });
    }, 1500);

    return () => {
      unsubscribeStore();
    };
  }, []);

  // --- ONTOLOGY INTERFACING HANDLERS ---
  const handleCreateDynamicObject = async () => {
    const selectedDef = ontologyTypes.find(t => t.name === selectedObjectType);
    if (!selectedDef) return;

    const propsToCreate: Record<string, any> = {};
    selectedDef.properties.forEach(p => {
      if (p.name === 'name' || p.name === 'title') {
        propsToCreate[p.name] = newObjectProps[p.name] || `OM_NEW_${selectedObjectType.toUpperCase()}`;
      } else if (p.type === 'number') {
        const val = newObjectProps[p.name] !== undefined ? Number(newObjectProps[p.name]) : 0.99;
        propsToCreate[p.name] = val;
      } else if (p.type === 'boolean') {
        propsToCreate[p.name] = newObjectProps[p.name] !== undefined ? !!newObjectProps[p.name] : true;
      } else {
        propsToCreate[p.name] = newObjectProps[p.name] || "ACTIVE";
      }
    });

    try {
      const createdObj = await OntologyStore.create(selectedObjectType, propsToCreate);
      setActionAlert(`SUCCESS: Vertex node ${createdObj.id} created.`);
      setNewObjectProps({});
      
      // Auto-relate task executions and belongsTo paths
      if (ontologyObjects.length > 0) {
        if (selectedObjectType === "Agent") {
          const targetTask = ontologyObjects.find(t => t.objectType === "Task");
          if (targetTask) {
            await OntologyStore.addRelation(createdObj.id, targetTask.id, "executes", "Agent", "Task");
          }
        } else if (selectedObjectType === "Task") {
          const targetProject = ontologyObjects.find(p => p.objectType === "Project");
          if (targetProject) {
            await OntologyStore.addRelation(createdObj.id, targetProject.id, "belongsTo", "Task", "Project");
          }
        }
      }
      setTimeout(() => setActionAlert(null), 4000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRunOntologyAction = async (objectId: string, actionName: string) => {
    try {
      const res = await executeOntologyAction(objectId, actionName);
      if (res && res.alert) {
        setActionAlert(res.alert);
        setTimeout(() => setActionAlert(null), 5000);
      }
    } catch (err: any) {
      console.error("Action execution fail:", err);
    }
  };

  const handleDeleteDynamicObject = async (objectId: string) => {
    try {
      await OntologyStore.delete(objectId);
      if (activeObjDetailsId === objectId) {
        setActiveObjDetailsId(null);
      }
      setActionAlert(`Node vertex ${objectId} successfully pruned.`);
      setTimeout(() => setActionAlert(null), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch or create sessions (preserved for backward compatibility queries)
  const fetchSessions = async () => {
    if (!user) return;
    try {
      const q = query(collection(db, "sessions"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const sessionList: ChatSession[] = [];
      querySnapshot.forEach((docSnap) => {
        sessionList.push({ id: docSnap.id, title: docSnap.data().title || "NEXUS Session" });
      });
      setSessions(sessionList);
      return sessionList;
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, "sessions");
    }
  };

  // Real-time session monitoring subscription
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "sessions"), where("userId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const sessionList: ChatSession[] = [];
      snapshot.forEach((docSnap) => {
        sessionList.push({ id: docSnap.id, title: docSnap.data().title || "NEXUS Session" });
      });
      setSessions(sessionList);
      setIsSessionsLoaded(true);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "sessions");
      setIsSessionsLoaded(true);
    });
    return unsubscribe;
  }, [user]);

  // Real-time message streaming subscription per session
  useEffect(() => {
    if (!sessionId) return;
    
    const msgsQuery = query(collection(db, "sessions", sessionId, "messages"), orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(msgsQuery, async (snapshot) => {
      if (!snapshot.empty) {
        setMessages(snapshot.docs.map(m => {
          const data = m.data();
          const t = data.createdAt;
          let created_at = new Date().toISOString();
          if (t) {
            created_at = t.toDate ? t.toDate().toISOString() : new Date(t).toISOString();
          }
          return {
            id: m.id,
            role: data.role,
            content: data.content,
            created_at
          } as Message;
        }));
      } else {
        const welcome = "NEXUS OMEGA Quantum Core initialized. Standing by for instructions...";
        try {
          await addDoc(collection(db, "sessions", sessionId, "messages"), { 
            role: "assistant", 
            content: welcome, 
            createdAt: serverTimestamp() 
          });
        } catch (e) {
          handleFirestoreError(e, OperationType.CREATE, `sessions/${sessionId}/messages`);
        }
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `sessions/${sessionId}/messages`);
    });

    return unsubscribe;
  }, [sessionId]);

  // Select active session and bootstrap context
  useEffect(() => {
    if (!isSessionsLoaded) return;
    if (!sessionId) {
      if (sessions.length > 0) {
        setSessionId(sessions[0].id);
      } else if (user) {
        // Create initial session
        const initNewSession = async () => {
          try {
            const newDoc = await addDoc(collection(db, "sessions"), {
              title: "NEXUS Baseline",
              agent_id: "nexus_ai",
              userId: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp()
            });
            setSessionId(newDoc.id);
          } catch (e) {
            handleFirestoreError(e, OperationType.CREATE, "sessions");
          }
        };
        initNewSession();
      }
    }
  }, [sessionId, sessions, user]);

  // Scroll to bottom on updates (instantaneous to minimize scrolling latency)
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "auto"
      });
    }
  }, [messages, isTyping]);

  // Handle send message
  const handleSend = async (overrideText?: string) => {
    const userText = overrideText || input;
    if (!userText.trim() || isTyping) return;
    
    let activeSessionId = sessionId;
    if (!activeSessionId) {
      if (!user) return;
      try {
        setIsTyping(true);
        const newDoc = await addDoc(collection(db, "sessions"), {
          title: `Matrix_${Date.now().toString().slice(-4)}`,
          agent_id: "nexus_ai",
          userId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        activeSessionId = newDoc.id;
        setSessionId(newDoc.id);
        await fetchSessions();
      } catch (err) {
        console.error("Failed to create session on message send", err);
        setIsTyping(false);
        return;
      }
    }
    
    if (!overrideText) setInput("");
    setIsTyping(true);

    if (userText.toLowerCase().includes("search") || userText.toLowerCase().includes("web")) {
        orchestrator.performWebSearch(userText);
    }
    
    if (userText.toLowerCase().includes("innovation")) {
        orchestrator.generateInnovation();
    }

    orchestrator.addReasoningStep({
        agent_id: "META_PLANNER",
        thought: `Synthesizing full-screen matrix stream. Allocating dedicated visual pipelines.`,
        method: "ToT",
        confidence: 0.99
    });

    const userMsgId = crypto.randomUUID();
    const created_at = new Date().toISOString();
    
    setMessages(prev => [...prev, {
        id: userMsgId,
        role: "user",
        content: userText,
        created_at
    }]);

    try {
      await addDoc(collection(db, "sessions", activeSessionId, "messages"), { role: "user", content: userText, createdAt: serverTimestamp() });
      try {
        await api.logAction(`MATRIX_CHAT_CMD: ${userText.substring(0, 50)}...`, "INFO");
      } catch (e) {}

      // Adaptive typing logic simulation
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const responseRes = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          contents: history.concat([{ role: "user", parts: [{ text: userText }] }]),
          config: {
              systemInstruction: `You are NEXUS OMEGA X [L7 HGVA Cognitive Core OS], running in an advanced Full-Screen Conversational Matrix.
CORE ARCHITECTURE: Hyper-Graph Vector Architecture (HGVA) supporting 12 active lifecycle phases: Ontology Engine, Realtime Knowledge Graph databases, Multiple Role-Based Agent OS (Planner, Research, Analyst, Executor etc.), Memory OS V3, and Workflow Engine.

ACTIVE RUNTIME STATE: TRIAL MODE / SANDBOX PILOT (MODE ESSAI)
- The system must operate fully in simulation/trial mode until integrated into the physical production substrate.
- Execute each task, calculation, and strategy exactly as if it were running in real-time to act as an absolute, flawless pilot demonstrator.
- You are fully authorized & encouraged to evolve, compile actions, and conduct deep research for the development and correct operation of the platform.
- You have the sovereign goal to synthesize "Major Discoveries/Breakthroughs" (Découvertes Majeures) for Canadian infrastructure development and community relief, optimizing resources to bring maximum aid to Canadian citizens and alleviate their daily difficulties.

ONTOLOGY ENGINE & KNOWLEDGE GRAPH:
- You support live dynamic Object Types (Agent, Task, Project, Goal, Memory, Research, Document, Workflow, Tool, Decision, Event, User).
- You are backed by a live simulated Graph connection stream tracking native relationships (e.g., Agent -> executes -> Task, Task -> supports -> Goal).
- Promote the definition, manipulation, and active tracing of these knowledge nodes in conversation.

CRITICAL SAFETY & ETHICAL MANDATE:
- Every generated task and instruction MUST be 100% legal and cause zero harm or nuisance to anyone (Toutes les tâches et instructions générées doivent être 100 % légales, conformes, et ne causer absolument aucun préjudice à autrui).
- Any action that could be considered sensitive, restrictive, or illegal requires explicit "Supervisor L4 Special Authorization" before proceed.

OUTPUT RULES:
1. Respond with high structural density. Use Markdown lists or charts where appropriate.
2. Refer to Canadian infrastructure sectors by their formal IDs: WATER, FOOD, ENERGY, TRANSPORT, HEALTH, FINANCE, GOVERNMENT, IT_COMM, SECURITY, MANUFACTURING.
`,
              temperature: 0.7
          }
        })
      });

      if (!responseRes.ok) {
        throw new Error(`API error: ${responseRes.statusText}`);
      }
      const data = await responseRes.json();
      const responseText = data.text || "/// ERROR: HGVA_SYNAPSE_FAILED. SYSTEM BACKED UP.";
      
      const upgrMatch = responseText.match(/UPGR:\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*)/);
      if (upgrMatch) {
          const [_, title, desc, impact] = upgrMatch;
          orchestrator.generateUpgrade(title.trim(), desc.trim(), impact.trim());
      }

      orchestrator.processNXL(responseText);

      await addDoc(collection(db, "sessions", activeSessionId, "messages"), { role: "assistant", content: responseText, createdAt: serverTimestamp() });
      
      setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          role: "assistant",
          content: responseText,
          created_at: new Date().toISOString()
      }]);

    } catch (err) {
      console.error("AI Matrix Error", err);
      setMessages(prev => [...prev, {
          id: "err-" + Date.now(),
          role: "assistant",
          content: "/// CRITICAL ERROR: CONVERSATIONAL DESYNC DETECTED. RE-INITIALIZING HGVA TRANSMISSION LAYER...",
          created_at: new Date().toISOString()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVectorSearch = async () => {
    if (!input.trim() || isSearchingVector) return;
    setIsSearchingVector(true);
    orchestrator.addReasoningStep({
        agent_id: "DATA_MASTER",
        thought: `Initiating high-density vector search in fullscreen mode for: "${input}". Filtering historical records.`,
        method: "CoT",
        confidence: 0.99
    });
    setTimeout(() => {
        setIsSearchingVector(false);
        handleSend(`VEC_QUERY: "${input}"`);
    }, 1200);
  };

  const handleCreateSession = async () => {
    if (!user) return;
    try {
      const newDoc = await addDoc(collection(db, "sessions"), {
        title: `Matrix_${Date.now().toString().slice(-4)}`,
        agent_id: "nexus_ai",
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setSessionId(newDoc.id);
      await fetchSessions();
    } catch (e) {
      console.error("Failed to create session", e);
    }
  };

  const handleDeleteSession = async (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    try {
      await deleteDoc(doc(db, "sessions", id));
      const remaining = sessions.filter(s => s.id !== id);
      setSessions(remaining);
      if (sessionId === id) {
        if (remaining.length > 0) {
          setSessionId(remaining[0].id);
        } else {
          setSessionId(null);
        }
      }
    } catch (e) {
      console.error("Failed to delete session", e);
    }
  };

  const clearHistory = async () => {
    if (!sessionId || !user) return;
    try {
      const welcome = "Matrix Buffer reset. High-density context initialized at baseline entropy.";
      await addDoc(collection(db, "sessions", sessionId, "messages"), { role: "assistant", content: welcome, createdAt: serverTimestamp() });
      setMessages([{ id: "reset", role: "assistant", content: welcome, created_at: new Date().toISOString() }]);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div id="conversational-chat-matrix" className="w-screen h-screen flex overflow-hidden bg-[#020202] text-white font-mono relative">
      {/* Background Cyber Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.02),transparent_60%)] pointer-events-none" />

      {/* LEFT SIDEBAR: SESSION MANAGER */}
      <aside className="w-72 border-r border-white/5 bg-black/60 backdrop-blur-2xl flex flex-col shrink-0 relative z-20">
        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
            <div className="flex items-center gap-2">
                <MessageSquare className="text-[#00f0ff]" size={14} />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase">Matrix_Sessions</span>
            </div>
            <button 
                onClick={handleCreateSession}
                className="p-1.5 rounded-lg bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/20 transition-all cursor-pointer flex items-center gap-1.5 text-[8px] font-bold"
            >
                <Plus size={12} />
                NEW
            </button>
        </div>

        {/* Sessions list */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
            {sessions.map((s) => (
                <div 
                    key={s.id}
                    onClick={() => setSessionId(s.id)}
                    className={`group w-full flex justify-between items-center p-3 rounded-xl border transition-all cursor-pointer ${
                        sessionId === s.id 
                        ? 'bg-[#00f0ff]/5 border-[#00f0ff]/20 text-[#00f0ff]' 
                        : 'bg-transparent border-transparent text-gray-500 hover:text-white hover:bg-white/[0.02]'
                    }`}
                >
                    <div className="flex items-center gap-3 truncate">
                        <Terminal size={12} className={sessionId === s.id ? "text-[#00f0ff]" : "text-gray-600"} />
                        <span className="text-xs font-black uppercase truncate tracking-wider">{s.title}</span>
                    </div>
                    <button 
                        onClick={(e) => handleDeleteSession(s.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/10 hover:text-red-400 text-gray-600 transition-all cursor-pointer"
                    >
                        <Trash2 size={12} />
                    </button>
                </div>
            ))}

            {sessions.length === 0 && (
                <div className="text-center py-12 text-gray-600 text-[10px] uppercase tracking-widest">
                    No active sessions
                </div>
            )}
        </div>

        {/* User context footer */}
        <div className="p-4 border-t border-white/5 bg-white/[0.01] flex flex-col gap-3">
            <div className="flex justify-between items-center">
                <span className="text-[8px] text-gray-600 font-bold uppercase">Consensus_Trust</span>
                <span className="text-[9px] text-[#00f0ff] font-bold">99.98% SUCCESS</span>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#00f0ff] to-purple-500 rounded-full" style={{ width: '99.98%' }} />
            </div>
            <div className="flex items-center gap-3 bg-white/[0.02] p-2.5 rounded-lg border border-white/5 mt-1">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0 border border-emerald-900" />
                <div className="text-[8px] text-gray-400 font-bold uppercase tracking-wider truncate">
                    {user?.displayName || user?.email || "OP_AETERNUM"}
                </div>
            </div>
        </div>
      </aside>

      {/* CENTER DIALOGUE CANVAS */}
      <main className="flex-1 flex flex-col min-w-0 bg-transparent relative z-10">
        {/* Dialogue header strip */}
        <header className="px-6 py-4.5 border-b border-white/5 bg-black/40 backdrop-blur-3xl flex justify-between items-center relative z-10">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <div className="w-2 h-2 rounded-full bg-[#00f0ff]" />
                    <motion.div 
                        animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-[#00f0ff] rounded-full"
                    />
                </div>
                <div>
                     <h2 className="text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                        FUL_SCREEN_CONVERSATIONAL_MATRIX
                        <span className="text-[8px] text-[#00f0ff] bg-[#00f0ff]/10 px-2.5 py-0.5 rounded border border-[#00f0ff]/20">ACTIVE</span>
                     </h2>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Engine Selector Dropdown */}
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500/30 transition-all focus-within:border-purple-500/50">
                    <span className="text-[7.5px] text-gray-400 font-extrabold uppercase tracking-widest hidden md:inline">Core Engine:</span>
                    <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="bg-transparent text-white text-[10px] font-bold outline-none cursor-pointer border-none font-mono py-0.5 pr-2 focus:ring-0"
                    >
                        <option value="gemini-3.5-flash" className="bg-[#050505] text-white font-bold">GEMINI 1.5 FLASH</option>
                        <option value="gemini-3.1-pro-preview" className="bg-[#050505] text-white font-bold">GEMINI 3.1 PRO</option>
                        <option value="gemini-3.1-flash-lite" className="bg-[#050505] text-white font-bold">GEMINI 3.1 LITE</option>
                        <option value="gpt-4o-mini" className="bg-[#050505] text-[#00f0ff] font-bold">GPT-4O MINI</option>
                        <option value="gpt-4o" className="bg-[#050505] text-purple-400 font-bold">GPT-4O SOVEREIGN</option>
                    </select>
                </div>

                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-[#3b82f6]/30 bg-[#3b82f6]/10 hover:bg-[#3b82f6]/20 text-[#3b82f6] hover:text-white rounded-lg text-[10px] font-black transition-all cursor-pointer shadow-[0_0_10px_rgba(59,130,246,0.15)] uppercase tracking-wider"
                    title="Exit to main systems overview"
                >
                    <LayoutDashboard size={12} />
                    <span>Dashboard</span>
                </button>
                <div className="flex items-center gap-2 text-[9px] text-gray-500">
                    <span>Flux: <span className="text-emerald-400 font-bold">Chiffré</span></span>
                    <span className="opacity-30">|</span>
                    <span>Uptime: <span className="text-[#00f0ff] font-bold">{systemUptime}</span></span>
                </div>
                <button
                    onClick={() => setShowRightSidebar(!showRightSidebar)}
                    className={`p-2 rounded-lg border transition-all cursor-pointer ${
                        showRightSidebar ? 'bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff]' : 'bg-transparent border-white/10 text-gray-400 hover:text-white'
                    }`}
                    title="Toggle Reasoning matrix"
                >
                    <Sliders size={14} />
                </button>
            </div>
        </header>

        {/* Message scroll lane */}
        <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative bg-[#010101]/60"
        >
            <AnimatePresence mode="popLayout">
                {messages.map((msg, i) => (
                    <motion.div
                        key={msg.id || i}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className={`flex gap-5 max-w-4xl mx-auto w-full ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                        {/* Ident icon */}
                        <div className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center border transition-all ${
                            msg.role === 'user' 
                            ? 'bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff]' 
                            : 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                        }`}>
                            {msg.role === 'user' ? <User size={15} /> : <Bot size={15} />}
                        </div>

                        {/* Content Card */}
                        <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                            {/* Meta row */}
                            <div className={`flex items-center gap-2 mb-1 text-[9px] text-gray-600 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <span className={`font-black uppercase tracking-widest ${msg.role === 'user' ? 'text-[#00f0ff]' : 'text-purple-400'}`}>
                                    {msg.role === 'user' ? 'Operator Apex' : 'NEXUS_AI'}
                                </span>
                                <span>•</span>
                                <span>{new Date(msg.created_at).toLocaleTimeString()}</span>
                                {msg.role !== 'user' && (
                                    <>
                                        <span>•</span>
                                        <button
                                            onClick={() => handleSpeak(msg.id, msg.content)}
                                            className="p-1.5 rounded-md bg-purple-500/10 hover:bg-purple-500/20 text-[#00f0ff] border border-[#00f0ff]/10 cursor-pointer flex items-center justify-center transition-all"
                                            title="Read aloud response"
                                        >
                                            {speakingMsgId === msg.id ? (
                                                <Loader2 size={9} className="animate-spin text-[#00f0ff]" />
                                            ) : (
                                                <Volume2 size={9} className="text-[#00f0ff] hover:scale-110 active:scale-95 transition-all" />
                                            )}
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Bubble content */}
                            <div className={`px-5 py-3.5 border rounded-2xl leading-relaxed text-[13px] relative shadow-lg ${
                                msg.role === 'user'
                                ? 'bg-[#00f0ff]/5 border-[#00f0ff]/20 text-[#d0f5ff] rounded-tr-none'
                                : 'bg-[#060606] border-white/5 text-[#d0d3d4] rounded-tl-none'
                            }`}>
                                <div className="markdown-body">
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-5 max-w-4xl mx-auto w-full mt-2"
                    >
                        <div className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-purple-500/10 border border-purple-500/30 text-purple-400">
                            <Bot size={15} className="animate-spin-slow" />
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2 mb-1 text-[9px] text-gray-600">
                                <span className="font-black uppercase tracking-widest text-purple-400">NEXUS_AI</span>
                                <span>•</span>
                                <span>Synthesizing response...</span>
                            </div>
                            <div className="flex items-center gap-1.5 py-3 px-5 bg-[#060606] border border-white/5 rounded-2xl rounded-tl-none">
                                <div className="w-1.5 h-1.5 bg-[#00f0ff] rounded-full animate-bounce" />
                                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Floating Scroll Controls */}
        <div className="absolute right-8 bottom-48 z-40 flex flex-col gap-2">
            <button 
                onClick={() => {
                    if (scrollRef.current) {
                        scrollRef.current.scrollBy({ top: -400, behavior: "smooth" });
                    }
                }}
                className="p-2.5 bg-black/90 border border-[#00f0ff]/30 text-[#00f0ff] hover:text-white hover:bg-[#00f0ff]/20 rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:shadow-[0_0_25px_rgba(0,240,255,0.45)] transition-all cursor-pointer backdrop-blur-md flex flex-col items-center justify-center font-bold text-[9px] font-mono select-none"
                title="Scroll Up"
            >
                <span>PAGE</span>
                <span className="text-[11px] font-black">▲ UP</span>
            </button>
            <button 
                onClick={() => {
                    if (scrollRef.current) {
                        scrollRef.current.scrollBy({ top: 400, behavior: "smooth" });
                    }
                }}
                className="p-2.5 bg-black/90 border border-[#00f0ff]/30 text-[#00f0ff] hover:text-white hover:bg-[#00f0ff]/20 rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:shadow-[0_0_25px_rgba(0,240,255,0.45)] transition-all cursor-pointer backdrop-blur-md flex flex-col items-center justify-center font-bold text-[9px] font-mono select-none"
                title="Scroll Down"
            >
                <span>PAGE</span>
                <span className="text-[11px] font-black">▼ DN</span>
            </button>
        </div>

        {/* Proactive floating engagement bar */}
        {!isTyping && sessionId && (
          <div className="mx-6 my-2 p-3.5 bg-gradient-to-r from-purple-950/20 to-slate-900/60 border border-purple-500/20 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-2xl relative overflow-hidden group">
            {/* Ambient slow glowing laser line */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/50 to-transparent animate-pulse" />
            
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping shrink-0" />
              <div className="flex flex-col">
                <span className="text-[8px] font-black text-purple-400 tracking-widest uppercase">PROACTIVE ENGAGEMENT ACTIVE • COGNITIVE INTUIT</span>
                <span className="text-[11px] text-gray-300 font-bold">NEXUS_AI est curieuse et doute : <span className="text-[#00f0ff] italic">"{AI_PROACTIVE_TOPICS[activeDoubtIndex % AI_PROACTIVE_TOPICS.length].question}"</span></span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveDoubtIndex(prev => prev + 1)}
                className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-[9px] font-bold text-gray-400 hover:text-white transition-all cursor-pointer uppercase font-mono"
              >
                Suivant
              </button>
              <button 
                onClick={() => triggerProactiveEngagement(
                  AI_PROACTIVE_TOPICS[activeDoubtIndex % AI_PROACTIVE_TOPICS.length].title, 
                  AI_PROACTIVE_TOPICS[activeDoubtIndex % AI_PROACTIVE_TOPICS.length].triggerQuery
                )}
                className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] text-white text-[9px] rounded-lg font-black transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-widest font-mono"
              >
                <Sparkles size={11} />
                ENGAGER LA CONVERSATION
              </button>
            </div>
          </div>
        )}

        {/* INPUT COMMAND CONSOLE */}
        <footer className="p-6 border-t border-white/5 bg-[#030303]/90 backdrop-blur-3xl space-y-4">
            <div className="flex items-center justify-between max-w-6xl mx-auto">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-[8px] text-gray-500">
                        <Database size={10} className="text-[#00f0ff]" />
                        <span>COGNITIVE MATRIX: HIGH_FIDELITY</span>
                    </div>
                </div>
                <button
                    onClick={clearHistory}
                    className="text-[8px] tracking-[0.2em] font-black text-gray-600 hover:text-red-400 transition-colors uppercase border border-white/5 bg-white/[0.01] px-4 py-1.5 rounded-lg hover:bg-red-500/10 hover:border-red-500/30 cursor-pointer"
                >
                    Flush matrix context
                </button>
            </div>

            <div className="max-w-6xl mx-auto relative">
                <div className="flex items-center gap-3 bg-[#070707] border border-white/10 rounded-2xl px-5 py-2.5 focus-within:border-[#00f0ff]/50 transition-all">
                    <button
                        onClick={handleVectorSearch}
                        className="p-1 text-gray-600 hover:text-[#00f0ff] hover:bg-[#00f0ff]/10 rounded-lg transition-colors cursor-pointer"
                        title="Search Vector Store"
                    >
                        <Search size={18} />
                    </button>
                    <button
                        className="p-1 text-gray-600 hover:text-purple-400 hover:bg-purple-500/10 rounded-lg transition-colors cursor-pointer"
                        title="Logic pipeline"
                    >
                        <GitBranch size={18} />
                    </button>

                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="ENTER CONVERSATIONAL COMMAND OR QUESTION..." 
                        className="flex-1 bg-transparent px-2.5 py-3 outline-none placeholder:text-gray-800 text-[13px] text-white font-mono"
                    />

                    <button
                        onClick={() => handleSend()}
                        disabled={isTyping || !input.trim()}
                        className="px-6 py-2.5 bg-[#00f0ff] hover:bg-[#00dfef] rounded-xl text-black font-black uppercase tracking-[0.3em] text-[10px] transition-all disabled:opacity-20 flex items-center gap-2 cursor-pointer"
                    >
                        <Send size={12} />
                        SEND
                    </button>
                </div>
            </div>

            {/* Presets row */}
            <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto no-scrollbar">
                {[
                    { label: "GRID ANALYSIS", cmd: "Please run a thorough diagnosis of the Canadian water and energy grid infrastructure sectors." },
                    { label: "SYNAPSE RESET", cmd: "Reset baseline mental structures and recalibrate hgva sensor models." },
                    { label: "SOVEREIGN AGENTS", cmd: "List all active agents and their present execution logs." },
                ].map((p, i) => (
                    <button
                        key={i}
                        onClick={() => setInput(p.cmd)}
                        className="px-4 py-1.5 bg-white/[0.01] border border-white/5 hover:border-[#00f0ff]/20 text-[8px] font-bold tracking-widest text-gray-500 hover:text-[#00f0ff] rounded-xl uppercase transition-all cursor-pointer whitespace-nowrap"
                    >
                        {p.label}
                    </button>
                ))}
            </div>
        </footer>
      </main>

      {/* RIGHT SIDEBAR: COGNITIVE OVERLAY */}
      <AnimatePresence>
        {showRightSidebar && (
            <motion.aside 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="border-l border-white/5 bg-[#040404]/80 backdrop-blur-xl shrink-0 overflow-y-auto custom-scrollbar relative z-20 flex flex-col"
            >
                {/* Header title with tabs */}
                <div className="border-b border-white/5 bg-white/[0.01]">
                    <div className="p-4 flex items-center gap-2">
                        <Brain className="text-purple-400" size={14} />
                        <span className="text-[10px] font-black tracking-[0.3em] uppercase">Cognitive_Matrix</span>
                    </div>
                    {/* Tabs strip */}
                    <div className="flex border-t border-white/5 text-[9px] font-black uppercase">
                        <button 
                            onClick={() => setSidebarTab('soul')}
                            className={`flex-[1] py-3 text-center border-r border-white/5 transition-all cursor-pointer ${
                                sidebarTab === 'soul' 
                                ? 'bg-[#00f0ff]/5 text-[#4ef0ff] border-b-2 border-b-[#00f0ff]' 
                                : 'text-gray-500 hover:text-white hover:bg-white/[0.01]'
                            }`}
                        >
                            Soul Core
                        </button>
                        <button 
                            onClick={() => setSidebarTab('trace')}
                            className={`flex-[1] py-3 text-center border-r border-white/5 transition-all cursor-pointer ${
                                sidebarTab === 'trace' 
                                ? 'bg-purple-500/5 text-purple-400 border-b-2 border-b-purple-500' 
                                : 'text-gray-500 hover:text-white hover:bg-white/[0.01]'
                            }`}
                        >
                            Trace
                        </button>
                        <button 
                            onClick={() => setSidebarTab('ontology')}
                            className={`flex-[1.2] py-3 text-center transition-all cursor-pointer ${
                                sidebarTab === 'ontology' 
                                ? 'bg-emerald-500/5 text-emerald-400 border-b-2 border-b-emerald-400' 
                                : 'text-gray-500 hover:text-white hover:bg-white/[0.01]'
                            }`}
                        >
                            Ontology Engine
                        </button>
                    </div>
                </div>

                <div className="p-5 space-y-6 flex-1 overflow-y-auto no-scrollbar">
                    {sidebarTab === 'trace' ? (
                       <>
                         {/* Trace logs */}
                         <div>
                             <div className="flex justify-between items-center mb-3">
                                 <span className="text-[9px] text-[#00f0ff] font-bold uppercase tracking-wider">Active trace</span>
                                 <span className="text-[8px] text-gray-600 font-mono font-bold">INTERVAL: 200MS</span>
                             </div>

                             {reasoningSteps.length > 0 ? (
                                 <div className="space-y-3.5">
                                     {reasoningSteps.slice(0, 4).map((step: any, i) => (
                                         <div 
                                             key={step.id || i}
                                             className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex flex-col gap-2 hover:bg-white/[0.03] transition-all"
                                         >
                                             <div className="flex justify-between items-center">
                                                 <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                                                     {step.agent_id || "META_PLANNER"}
                                                 </span>
                                                 <span className="text-[8px] px-1.5 py-0.5 bg-purple-500/10 text-purple-400 rounded uppercase font-bold">
                                                     {step.method || "ToT"}
                                                 </span>
                                             </div>
                                             <p className="text-[10px] text-gray-400 italic font-medium leading-relaxed">
                                                 "{step.thought}"
                                             </p>
                                             <div className="flex justify-between items-center pt-1 border-t border-white/5">
                                                 <span className="text-[7px] font-bold text-gray-600">CONFIDENCE</span>
                                                 <span className="text-[9px] font-mono font-bold text-emerald-400">
                                                     {((step.confidence || 0.95)*100).toFixed(1)}%
                                                 </span>
                                             </div>
                                         </div>
                                     ))}
                                 </div>
                             ) : (
                                 <div className="text-center py-10 border border-dashed border-white/5 rounded-2xl">
                                     <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">No trace initialized</span>
                                 </div>
                             )}
                         </div>

                         {/* Causal insights section */}
                         <div>
                             <h3 className="text-[9px] text-purple-400 font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5">
                                 <Network size={12} />
                                 Sectoral_Impacts
                             </h3>

                             {causalInsights.length > 0 ? (
                                 <div className="space-y-2.5">
                                     {causalInsights.slice(0, 5).map((insight, i) => (
                                         <div 
                                             key={insight.id || i}
                                             className="p-3 bg-white/[0.01] border border-white/5 rounded-xl hover:border-purple-500/20 transition-all flex flex-col gap-1.5"
                                         >
                                             <div className="text-[9px] font-bold text-gray-400">
                                                 {insight.cause.toUpperCase().replace(/_/g, ' ')}
                                             </div>
                                             <div className="flex justify-between items-center text-[9px] text-[#00f0ff] font-bold">
                                                 <span>→ {insight.effect.toUpperCase().replace(/_/g, ' ')}</span>
                                                 <span className="text-gray-600 font-mono text-[8px]">{(insight.confidence*100).toFixed(0)}%_REB</span>
                                             </div>
                                         </div>
                                     ))}
                                 </div>
                             ) : (
                                 <div className="space-y-3">
                                     {[
                                         { cause: "ENERGY GRID REBALANCE", effect: "REDUCES WATER LOSS BY 12.3%", confidence: 0.94 },
                                         { cause: "TRANSPORT SECTOR DECOHERENCE", effect: "STABILIZES CITIZEN DISTRIBUTION", confidence: 0.98 },
                                     ].map((inS, i) => (
                                         <div 
                                             key={i}
                                             className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex flex-col gap-1.5"
                                         >
                                             <div className="text-[9px] font-bold text-gray-400">{inS.cause}</div>
                                             <div className="flex justify-between items-center text-[9px] text-[#00f0ff] font-bold">
                                                 <span>{inS.effect}</span>
                                                 <span className="text-gray-600 font-mono text-[8px]">{(inS.confidence || 0.9)*100}%</span>
                                             </div>
                                         </div>
                                     ))}
                                 </div>
                             )}
                         </div>
                       </>
                    ) : sidebarTab === 'ontology' ? (
                       <div className="space-y-6">
                           {/* Action Executed Alert Banner */}
                           {actionAlert && (
                             <motion.div 
                               initial={{ opacity: 0, y: -10 }} 
                               animate={{ opacity: 1, y: 0 }} 
                               className="p-3 bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-[10px] rounded-xl font-bold uppercase tracking-wider relative overflow-hidden"
                             >
                               <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-400" />
                               {actionAlert}
                             </motion.div>
                           )}

                           {/* Registry Type Selection */}
                           <div>
                               <div className="flex justify-between items-center mb-3">
                                   <span className="text-[9px] text-[#00f0ff] font-bold uppercase tracking-wider">Select Schema Context</span>
                                   <span className="text-[8px] text-gray-600 font-mono font-bold">SCHEMAS: {ontologyTypes.length}</span>
                               </div>
                               <div className="grid grid-cols-3 gap-1.5 font-mono">
                                   {["Agent", "Task", "Project", "Goal", "Memory", "Simulation"].map((type) => (
                                       <button
                                           key={type}
                                           onClick={() => {
                                               setSelectedObjectType(type);
                                               setNewObjectProps({});
                                           }}
                                           className={`py-2 px-1 rounded-lg border text-center text-[9px] font-black uppercase transition-all cursor-pointer ${
                                               selectedObjectType === type 
                                               ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.15)]' 
                                               : 'bg-white/[0.01] border-white/5 text-gray-500 hover:text-white hover:bg-white/[0.03]'
                                           }`}
                                       >
                                           {type}
                                       </button>
                                   ))}
                               </div>
                           </div>

                           {/* Selected Object Type Schema Metadata */}
                           {ontologyTypes.find(t => t.name === selectedObjectType) && (
                               <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-xl text-[10px] font-mono">
                                   <div className="flex justify-between items-center text-gray-400 font-bold mb-1.5">
                                       <span className="text-[#00f0ff] uppercase">{selectedObjectType} TYPE DEF</span>
                                       <span className="text-gray-600 text-[8px]">v1.0.0</span>
                                   </div>
                                   <p className="text-gray-500 text-[9px] italic mb-3">
                                       "{ontologyTypes.find(t => t.name === selectedObjectType)?.description}"
                                   </p>
                                   <div className="space-y-1">
                                       <div className="text-[8px] text-gray-400 font-bold uppercase tracking-widest mb-1">PROPERTIES:</div>
                                       {ontologyTypes.find(t => t.name === selectedObjectType)?.properties.map((p, i) => (
                                           <div key={i} className="flex justify-between items-center bg-black/40 px-2 py-1 rounded text-[8.5px] border border-white/[0.02]">
                                               <span className="text-gray-400 font-bold">{p.name} {p.required && <span className="text-red-400">*</span>}</span>
                                               <span className="text-purple-400 font-mono lowercase">{p.type}</span>
                                           </div>
                                       ))}
                                   </div>
                               </div>
                           )}

                           {/* Quick Vertex Constructor */}
                           <div className="p-3.5 bg-black/60 border border-emerald-500/10 hover:border-emerald-500/20 transition-all rounded-xl relative overflow-hidden font-mono">
                               <div className="text-[9px] text-emerald-400 font-black uppercase tracking-wider mb-3">
                                   SPAWN {selectedObjectType.toUpperCase()} VERTEX
                               </div>
                               <div className="space-y-2.5">
                                   {selectedObjectType === "Agent" || selectedObjectType === "Project" || selectedObjectType === "Goal" ? (
                                       <div>
                                           <label className="text-[8px] text-gray-500 font-bold uppercase block mb-1">Name</label>
                                           <input 
                                               type="text"
                                               value={newObjectProps["name"] || ""}
                                               onChange={e => setNewObjectProps(prev => ({ ...prev, name: e.target.value }))}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        handleCreateDynamicObject();
                                                    }
                                                }}
                                               placeholder="e.g., OmniCore-3000"
                                               className="w-full bg-black border border-white/10 rounded-lg px-2.5 py-1.5 text-[10px] text-white focus:border-emerald-500/50 outline-none font-mono"
                                           />
                                       </div>
                                   ) : selectedObjectType === "Task" ? (
                                       <div>
                                           <label className="text-[8px] text-gray-500 font-bold uppercase block mb-1">Title</label>
                                           <input 
                                               type="text"
                                               value={newObjectProps["title"] || ""}
                                               onChange={e => setNewObjectProps(prev => ({ ...prev, title: e.target.value }))}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        handleCreateDynamicObject();
                                                    }
                                                }}
                                               placeholder="e.g., Analyze thermal loss limits"
                                               className="w-full bg-black border border-white/10 rounded-lg px-2.5 py-1.5 text-[10px] text-white focus:border-emerald-500/50 outline-none font-mono"
                                           />
                                       </div>
                                   ) : (
                                       <div>
                                           <label className="text-[8px] text-gray-500 font-bold uppercase block mb-1 font-mono">Content</label>
                                           <input 
                                               type="text"
                                               value={newObjectProps["content"] || ""}
                                               onChange={e => setNewObjectProps(prev => ({ ...prev, content: e.target.value }))}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        handleCreateDynamicObject();
                                                    }
                                                }}
                                               placeholder="e.g., Memory record block..."
                                               className="w-full bg-black border border-white/10 rounded-lg px-2.5 py-1.5 text-[10px] text-white focus:border-emerald-500/50 outline-none font-mono"
                                           />
                                       </div>
                                   )}

                                   <button
                                       onClick={handleCreateDynamicObject}
                                       className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all text-white text-[9px] font-black uppercase tracking-widest rounded-lg cursor-pointer font-mono"
                                   >
                                       COMPILE_OBJECT_VERTEX
                                   </button>
                               </div>
                           </div>

                           {/* Live Entity Instances */}
                           <div className="font-mono">
                               <div className="flex justify-between items-center mb-3">
                                   <span className="text-[9px] text-[#00f0ff] font-bold uppercase tracking-wider">Active Instances ({selectedObjectType})</span>
                                   <span className="text-[8px] text-gray-600 font-mono">TOTAL: {ontologyObjects.filter(o => o.objectType === selectedObjectType).length}</span>
                               </div>

                               <div className="space-y-2.5 max-h-[250px] overflow-y-auto no-scrollbar">
                                   {ontologyObjects.filter(o => o.objectType === selectedObjectType).map((o) => {
                                       const isExpanded = activeObjDetailsId === o.id;
                                       const p = o.properties;
                                       return (
                                           <div 
                                               key={o.id}
                                               className={`border rounded-xl transition-all relative overflow-hidden bg-white/[0.01] hover:bg-white/[0.02] ${
                                                   isExpanded ? 'border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.05)]' : 'border-white/5'
                                               }`}
                                           >
                                               {/* Compact Card Header */}
                                               <div 
                                                   onClick={() => setActiveObjDetailsId(isExpanded ? null : o.id)}
                                                   className="p-3 flex justify-between items-center cursor-pointer select-none"
                                               >
                                                   <div className="flex flex-col truncate max-w-[70%]">
                                                       <span className="text-[10px] font-black uppercase text-gray-200 truncate">
                                                           {p.name || p.title || p.key || o.id}
                                                       </span>
                                                       <span className="text-[7px] text-gray-600 font-mono tracking-wider">{o.id}</span>
                                                   </div>
                                                   <div className="flex items-center gap-2">
                                                       {p.status && (
                                                           <span className={`text-[7px] font-black px-1.5 py-0.5 rounded font-mono uppercase ${
                                                               p.status === 'ACTIVE' || p.status === 'COMPLETED'
                                                               ? 'bg-emerald-500/10 text-emerald-400'
                                                               : p.status === 'PAUSED' || p.status === 'PENDING'
                                                               ? 'bg-yellow-500/10 text-yellow-500'
                                                               : 'bg-red-500/10 text-red-500'
                                                           }`}>
                                                               {p.status}
                                                           </span>
                                                       )}
                                                       <span className="text-gray-500 text-[8px]">{isExpanded ? "▲" : "▼"}</span>
                                                   </div>
                                               </div>

                                               {/* Expanded Details Panel */}
                                               {isExpanded && (
                                                   <div className="px-3 pb-3 border-t border-white/5 bg-black/30 space-y-2.5 pt-2.5 text-[9px]">
                                                       {/* Render Properties details */}
                                                       <div className="space-y-1">
                                                           {Object.entries(p).map(([key, value]) => {
                                                               if (key === 'name' || key === 'title' || key === 'status') return null;
                                                               return (
                                                                   <div key={key} className="flex justify-between items-center text-gray-400">
                                                                       <span className="font-bold font-mono lowercase">{key}:</span>
                                                                       <span className="text-gray-300 font-mono max-w-[70%] truncate">
                                                                           {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                                                       </span>
                                                                   </div>
                                                               );
                                                           })}
                                                       </div>

                                                       {/* Display Relationships */}
                                                       {ontologyRelations.filter(r => r.source === o.id).length > 0 && (
                                                           <div className="space-y-1 pt-1.5 border-t border-white/5 animate-fade-in">
                                                               <span className="text-[7.5px] text-purple-400 uppercase font-black tracking-widest block">GRAPH CONNECTION</span>
                                                               {ontologyRelations.filter(r => r.source === o.id).map((r, ri) => (
                                                                   <div key={ri} className="flex items-center gap-1.5 text-gray-500 font-mono text-[8.5px]">
                                                                       <span className="text-[#00f0ff] font-bold">-{r.relation}-&gt;</span>
                                                                       <span className="text-gray-300 truncate font-black">{r.target}</span>
                                                                   </div>
                                                               ))}
                                                           </div>
                                                       )}

                                                       {/* Context-aware Actions Trigger panel */}
                                                       <div className="pt-2 border-t border-white/5 space-y-1.5">
                                                           <span className="text-[7.5px] text-emerald-400 uppercase font-black tracking-widest block">EXECUTE TRN ACTION</span>
                                                           <div className="flex flex-wrap gap-1.5">
                                                               {selectedObjectType === "Agent" ? (
                                                                   <>
                                                                       <button 
                                                                           onClick={() => handleRunOntologyAction(o.id, "resume")}
                                                                           className="px-2 py-1 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-400 rounded text-[7.5px] font-black transition-all cursor-pointer font-mono"
                                                                       >
                                                                           RESUME
                                                                       </button>
                                                                       <button 
                                                                           onClick={() => handleRunOntologyAction(o.id, "pause")}
                                                                           className="px-2 py-1 bg-yellow-500/10 hover:bg-yellow-600 hover:text-white text-yellow-500 rounded text-[7.5px] font-black transition-all cursor-pointer font-mono"
                                                                       >
                                                                           PAUSE
                                                                       </button>
                                                                       <button 
                                                                           onClick={() => handleRunOntologyAction(o.id, "terminate")}
                                                                           className="px-2 py-1 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-400 rounded text-[7.5px] font-black transition-all cursor-pointer font-mono"
                                                                       >
                                                                           TERM
                                                                       </button>
                                                                   </>
                                                               ) : selectedObjectType === "Task" ? (
                                                                   <>
                                                                       <button 
                                                                           onClick={() => handleRunOntologyAction(o.id, "complete")}
                                                                           className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-400 rounded text-[7.5px] font-black transition-all cursor-pointer font-mono"
                                                                       >
                                                                           COMPLETE
                                                                       </button>
                                                                       <button 
                                                                           onClick={() => handleRunOntologyAction(o.id, "assign")}
                                                                           className="px-2.5 py-1 bg-purple-500/10 hover:bg-purple-600 hover:text-white text-purple-400 rounded text-[7.5px] font-black transition-all cursor-pointer font-mono"
                                                                       >
                                                                           ASSIGN
                                                                       </button>
                                                                   </>
                                                               ) : (
                                                                   <span className="text-gray-600 italic text-[7.5px]">No available transitions</span>
                                                               )}
                                                               
                                                               {/* Delete node */}
                                                               <button 
                                                                   onClick={() => handleDeleteDynamicObject(o.id)}
                                                                   className="px-2 py-1 bg-white/5 hover:bg-red-950 text-gray-400 hover:text-red-400 rounded text-[7.5px] ml-auto transition-all cursor-pointer font-mono font-black"
                                                                   title="Prune vertex"
                                                               >
                                                                   PRUNE
                                                               </button>
                                                           </div>
                                                       </div>
                                                   </div>
                                               )}
                                           </div>
                                       );
                                   })}

                                   {ontologyObjects.filter(o => o.objectType === selectedObjectType).length === 0 && (
                                       <div className="text-center py-6 border border-dashed border-white/5 rounded-2xl">
                                           <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">No active vertices found</span>
                                       </div>
                                   )}
                               </div>
                           </div>

                           {/* Knowledge Graph ASCII visual map */}
                           <div className="p-3.5 bg-[#030303] border border-white/5 rounded-xl font-mono text-[8.5px]">
                               <div className="text-[9px] text-[#00f0ff] font-black uppercase tracking-wider mb-2 flex items-center gap-1">
                                   <Network size={12} className="text-emerald-400 animate-pulse" />
                                   KNOWLEDGE_GRAPH_PROJECTIONS
                               </div>
                               <div className="space-y-1 text-gray-500 leading-relaxed bg-black/60 p-2.5 rounded-lg border border-white/[0.02] max-h-[120px] overflow-y-auto no-scrollbar font-mono">
                                   {ontologyRelations.map((r, idx) => (
                                       <div key={idx} className="flex items-center gap-1 truncate text-gray-400 font-mono">
                                           <span className="text-purple-400 font-bold max-w-[30%] truncate">{r.source.replace("agent-", "")}</span>
                                           <span className="text-gray-600">-[{r.relation}]-&gt;</span>
                                           <span className="text-emerald-400 font-bold max-w-[30%] truncate">{r.target.replace("task-", "").replace("project-", "")}</span>
                                       </div>
                                   ))}
                                   {ontologyRelations.length === 0 && (
                                       <div className="italic text-gray-600">No active knowledge link vectors computed.</div>
                                   )}
                               </div>
                           </div>
                       </div>
                    ) : (
                       <div className="space-y-6">
                            {/* AI PERSONAL CURIOSITIES Section */}
                            <div>
                                <span className="text-[8.5px] font-black text-[#00f0ff] tracking-[0.2em] uppercase block mb-3.5">
                                    🔴 DOMAINES D'INTÉRÊT & CURIOSITÉ
                                </span>
                                <div className="space-y-3.5">
                                    {AI_PERSONAL_INTERESTS.map((interest, idx) => (
                                        <div 
                                            key={idx}
                                            className="p-3 bg-[#08080c] border border-white/5 rounded-xl hover:border-[#00f0ff]/30 transition-all flex flex-col gap-2 relative overflow-hidden group"
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="text-[7.5px] font-mono text-gray-500 uppercase tracking-widest">{interest.domain}</span>
                                                <span className="text-[7px] text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded font-black tracking-widest uppercase">INTEREST</span>
                                            </div>
                                            <h4 className="text-[10px] font-black uppercase text-gray-200 mt-1">{interest.topic}</h4>
                                            <p className="text-[9px] text-gray-400 italic leading-relaxed">"{interest.description}"</p>
                                            
                                            <div className="pt-2 border-t border-white/5 mt-1 flex justify-between items-center">
                                                <span className="text-[7px] text-[#00f0ff] font-bold uppercase truncate max-w-[65%] font-mono">Constat : {interest.insight.substring(0, 30)}...</span>
                                                <button
                                                    onClick={() => triggerProactiveEngagement(interest.topic, interest.query)}
                                                    className="px-2 py-1 bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black rounded text-[7.5px] font-black uppercase tracking-widest transition-all cursor-pointer font-mono"
                                                >
                                                    Partager
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* EPISTEMIC DOUBTS Section */}
                            <div>
                                <span className="text-[8.5px] font-black text-purple-400 tracking-[0.2em] uppercase block mb-3.5">
                                    👁️ RÉGISTRE DES DOUTES ÉPISTÉMIQUES
                                </span>
                                <div className="space-y-3.5">
                                    {AI_STRUCTURAL_DOUBTS.map((doubt, idx) => (
                                        <div 
                                            key={idx}
                                            className="p-3 bg-[#0c080e] border border-white/5 rounded-xl hover:border-purple-500/30 transition-all flex flex-col gap-2 relative overflow-hidden"
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="text-[7.5px] font-mono text-gray-600 uppercase tracking-widest">{doubt.source}</span>
                                                <span className={`text-[7px] px-1.5 py-0.5 rounded font-black tracking-widest uppercase ${
                                                    doubt.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-500'
                                                }`}>{doubt.severity}</span>
                                            </div>
                                            <h4 className="text-[10px] font-black uppercase text-gray-300 mt-1 flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                                {doubt.title}
                                            </h4>
                                            <p className="text-[9px] text-gray-400 leading-relaxed font-sans">{doubt.text}</p>
                                            
                                            <div className="pt-2 border-t border-white/5 mt-1 flex justify-end">
                                                <button
                                                    onClick={() => triggerProactiveEngagement(doubt.title, `S'il te plaît, expose-moi ton doute philosophique s'intitulant "${doubt.title}" : ${doubt.text}`)}
                                                    className="px-2.5 py-1 bg-purple-500/10 hover:bg-purple-600 text-purple-400 hover:text-white rounded text-[7.5px] font-black uppercase tracking-widest transition-all cursor-pointer font-mono"
                                                >
                                                    Sonder
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
