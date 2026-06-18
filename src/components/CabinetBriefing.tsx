import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldAlert,
  Play,
  Zap,
  Activity,
  Server,
  Droplets,
  Truck,
  HeartPulse,
  Send,
  Sparkles,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  FileText,
  Clock,
  Radio,
  FileBadge,
  TrendingDown
} from "lucide-react";
import { api } from "../lib/api";

interface CabinetBriefingProps {
  telemetry?: any;
}

export default function CabinetBriefing({ telemetry }: CabinetBriefingProps) {
  const [activeCrisis, setActiveCrisis] = useState<string | null>(null);
  const [simulationLog, setSimulationLog] = useState<any[]>([]);
  const [decreeText, setDecreeText] = useState("");
  const [dispatches, setDispatches] = useState<any[]>([
    {
      id: "1",
      title: "Directives de Continuité de l'Aube",
      sender: "Ministre de la Sécurité Nationale",
      content: "Coordination active lancée entre l'infrastructure Telecom et les générateurs énergétiques d'appoint de Secours.",
      time: "Il y a 10 min",
      urgency: "HIGH"
    },
    {
      id: "2",
      title: "Sécurisation Hydro-électrique",
      sender: "Secrétariat des Affaires Stratégiques",
      content: "Correction de la dérive de charge sur le barrage sectoriel Nord par l'IA. Statut repassé au vert.",
      time: "Il y a 35 min",
      urgency: "NORMAL"
    }
  ]);

  const [aiAnalysisTarget, setAiAnalysisTarget] = useState<string>("ENERGY");
  const [showExplanationDetail, setShowExplanationDetail] = useState(true);

  // Parse server telemetry
  const infra = telemetry?.telemetry?.infrastructure || {};
  const currentLogs = telemetry?.telemetry?.logs || [];

  // Map simplified sector terms
  const SECTOR_METRICS: Record<string, { label: string; icon: any; color: string; desc: string }> = {
    ENERGY: {
      label: "Réseau Électrique National",
      icon: Zap,
      color: "from-amber-400 to-amber-600",
      desc: "Supervision des centrales, lignes THT et stockage batterie nationale."
    },
    IT_COMM: {
      label: "Télécommunications & Internet",
      icon: Server,
      color: "from-[#00f0ff] to-blue-600",
      desc: "Sûreté des dorsales optiques, satellites souverains et réseaux d'urgence."
    },
    TRANSPORT: {
      label: "Gares & Logistique Routière",
      icon: Truck,
      color: "from-purple-400 to-purple-600",
      desc: "Flux ferroviaires stratégiques et corridors d'approvisionnement critiques."
    },
    WATER: {
      label: "Ressources en Eau & Distribution",
      icon: Droplets,
      color: "from-[#3b82f6] to-blue-800",
      desc: "Stations d'épuration, barrages d'Afrique/Europe et distribution d'eau potable."
    },
    HEALTH: {
      label: "Infrastructures Hospitalières",
      icon: HeartPulse,
      color: "from-emerald-400 to-emerald-600",
      desc: "Disponibilité des lits de secours, fournitures sanitaires et hôpitaux de campagne."
    }
  };

  // Pre-calculated detailed logic comparison parameters to demonstrate AI superiority
  const COMPARATIVE_DATA: Record<string, {
    legacyMethod: string;
    legacyTime: string;
    legacyGap: string;
    aiMethod: string;
    aiTime: string;
    aiLogic: string;
    scientificReason: string;
  }> = {
    ENERGY: {
      legacyMethod: "Régulation par délestage manuel séquentiel via appels téléphoniques des régulateurs.",
      legacyTime: "45 minutes à 3 heures",
      legacyGap: "Incapacité à prédire la cascade d'impédance. Le délestage tardif grille les transformateurs intermédiaires de sûreté.",
      aiMethod: "Micro-équilibrage cybernétique autonome via modulation de phase instantanée en micro-secondes.",
      aiTime: "12 millisecondes <0.01 sec",
      aiLogic: "Interpolation neuronale directe de la courbe de charge et redirection automatique des flux via topologies virtuelles d'alimentation.",
      scientificReason: "L'IA élimine les délais bureaucratiques d'interprétation humaine et résout l'équation différentielle de flux thermique du réseau en temps micro-linéaire avant que la surchauffe physique ne survienne."
    },
    IT_COMM: {
      legacyMethod: "Commutation manuelle sur routeurs physiques ou requêtes IP statiques auprès des opérateurs privés.",
      legacyTime: "2 à 6 heures",
      legacyGap: "Les boucles de paquets saturent les passerelles DNS d'État. Effet domino bloquant toutes les alertes gouvernementales.",
      aiMethod: "Routage polymorphique dynamique et auto-génération de réseaux maillés chiffrés d'État.",
      aiTime: "0.2 secondes",
      aiLogic: "Reconfiguration neuronale directe des couches OSI du protocole de transmission. Isolation immédiate des paquets suspects via graphe de propagation.",
      scientificReason: "En comprenant le modèle topologique du réseau comme une feuille de flux dynamique plutôt qu'un ensemble de serveurs physiques fixes, l'IA isole la menace au point de contact et maintient le réseau d'État actif sans reboot système."
    },
    TRANSPORT: {
      legacyMethod: "Élaboration papier de plans de déviation ferroviaire et routière et validation par décrets de crise.",
      legacyTime: "12 heures à 1 jour",
      legacyGap: "Entassement monstre des camions d'approvisionnement en entrée de ville, causant d'immenses goulets de panique.",
      aiMethod: "Guidage vectoriel adaptatif via jumeau numérique national de la logistique métropolitaine.",
      aiTime: "1.5 secondes",
      aiLogic: "Optimisation de flux de Riemann croisée avec l'indice de panique sociale, réorganisant le balisage dynamique routier en temps réel.",
      scientificReason: "L'intelligence compile 25 000 capteurs routiers instantanément, réorientant la chaîne logistique selon une rentabilité multifactorielle (temps de transport, consommation, résilience, sécurité)."
    },
    WATER: {
      legacyMethod: "Ouverture physique manuelle de vannes hydrauliques de décharge par des techniciens d'astreinte.",
      legacyTime: "1 à 5 heures",
      legacyGap: "Absence de capteurs prédictifs en amont. Les vannes de décharges sont souvent inondées, rendant l'accès humain mortel.",
      aiMethod: "Régulation hydro-pneumatique robotisée pilotée par rétro-propagation cybernétique.",
      aiTime: "0.5 secondes",
      aiLogic: "Estimation anticipée de pression par réseau d'apprentissage fluide et activation de clapets micro-mécaniques automatisés.",
      scientificReason: "En calculant l'onde de choc de cisaillement hydraulique par modélisation d'éléments finis en temps réel, l'IA soulage la pression sans endommager la robinetterie centrale."
    },
    HEALTH: {
      legacyMethod: "Saisie administrative de fiches d'admission d'urgence et répartition téléphonique des lits disponibles.",
      legacyTime: "2 heures",
      legacyGap: "Temps d'attente fatal pour les blessés graves. Désorganisation totale des ambulances qui tournent en rond.",
      aiMethod: "Allocation de ressources d'urgence par ordonnancement prédictif auto-adaptatif.",
      aiTime: "40 millisecondes",
      aiLogic: "Graphe neuronal de couplage optimal affectant instantanément un patient au meilleur lit disponible selon gravité, spécialité clinique et disponibilité d'appui.",
      scientificReason: "L'algorithme de couplage simultané élimine le temps mort administratif et fluidifie le transit de secours en maintenant l'efficacité du bloc à son maximum."
    }
  };

  // Trigger a full crisis simulation
  const handleSimulateCrisis = async (crisisKey: string, targetSector: string) => {
    setActiveCrisis(crisisKey);
    setAiAnalysisTarget(targetSector);

    // Initialize clean step logs explaining how AI intervenes
    setSimulationLog([
      {
        step: 1,
        title: "DÉTECTION DE L'ANOMALIE",
        desc: `Une faiblesse critique est apparue sur le secteur ${targetSector}. Le comportement dérive des statistiques nominales de 450%.`,
        status: "ALERT",
        diff: `Système Traditionnel: Ne verrait rien avant l'alarme physique (dans 15 min). L'IA détecte la micro-fluctuation instantanément.`
      }
    ]);

    // Force failure levels in state
    try {
      await api.logAction(`CRITICAL_ALERT: Crisis type [${crisisKey}] triggered on sector [${targetSector}]`, "ERROR");
    } catch (e) {}

    // Chain steps in simulator to clearly prove AI superiority step-by-step
    setTimeout(() => {
      setSimulationLog(prev => [
        ...prev,
        {
          step: 2,
          title: "COMPRÉHENSION DE LA LACUNE",
          desc: "Identification de l'engrenage domino. La surcharge menace de propager une coupure totale aux sous-systèmes dépendants.",
          status: "DIAGNOSTIC",
          diff: `Médiéval/Traditionnel: Les ingénieurs se réunissent en comité de crise. Temps perdu : 40 minutes. L'IA a déjà cartographié 100% de la topologie de panne.`
        }
      ]);
    }, 1500);

    setTimeout(() => {
      setSimulationLog(prev => [
        ...prev,
        {
          step: 3,
          title: "ÉDUCATION & RÉSOLUTION PAR L'IA",
          desc: "Application immédiate d'une topologie d'équilibrage résiliente. Verrouillage du noyau central et réinjection dynamique de secours.",
          status: "RESOLVED",
          diff: `Pourquoi c'est supérieur: Aucune action manuelle requise. Le système s'adapte de manière fluide sans interruption perceptible de l'utilisateur final.`
        }
      ]);
    }, 3500);
  };

  // Apply automatic AI repair to the degraded sector using standard flow
  const handleApplyAiStabilization = async (sector: string) => {
    try {
      await api.logAction(`EXECUTIVE_COMMAND: Minister approved AI strategic optimization for ${sector}`, "INFO");
      await api.stabilizeInfrastructure(sector);
      
      // Update local simulator status
      if (activeCrisis) {
        setSimulationLog(prev => [
          ...prev,
          {
            step: 4,
            title: "RETOUR AU STATUT NOMINAL",
            desc: `Le secteur ${sector} est entièrement sécurisé à 100% avec l'approbation du Cabinet Ministériel. Niveau d'efficience optimisé à 99.9%.`,
            status: "SUCCESS",
            diff: "Restauration en quelques secondes sans aucun redémarrage, validée par signature cryptographique d'État."
          }
        ]);
        setActiveCrisis(null);
      }
    } catch (e) {
      console.error("Failed to stabilize", e);
    }
  };

  // Dispatch formal state decrees over PubSub standard WebSockets
  const handleSendDecree = (e: React.FormEvent) => {
    e.preventDefault();
    if (!decreeText.trim()) return;

    const newDispatch = {
      id: Math.random().toString(),
      title: "Décret d'État Urgant",
      sender: "Cabinet du Premier Ministre",
      content: decreeText,
      time: "À l'instant",
      urgency: "CRITICAL"
    };

    setDispatches(prev => [newDispatch, ...prev]);
    setDecreeText("");

    // Simulate WebSocket propagation or official logging
    api.logAction(`STATE_DECREE: Dispatch broadcasted: "${newDispatch.content}"`, "CRITICAL");
  };

  // Read current system state and priority focuses
  const degradedSectors = Object.keys(infra).filter((key) => {
    const s = infra[key];
    return s.status === "CRITICAL" || s.status === "DEGRADED" || s.load > 0.85;
  });

  return (
    <div className="flex-1 flex flex-col gap-6 p-6 md:p-8 overflow-y-auto custom-scrollbar relative bg-[#040508] text-white">
      {/* Visual background luxury elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-blue-500/5 blur-3xl rounded-full" />

      {/* Sovereign Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs tracking-[0.3em] uppercase mb-1">
            <Radio size={14} className="animate-pulse" /> Portail Supérieur de l'État
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2 font-serif">
            Briefing Stratégique Cabinet Ministériel
          </h1>
          <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
            Interface exécutive de haute-sécurité. Ce tableau traduit la complexité de l'infrastructure nationale en données claires, exploitables immédiatement par un grand décideur de l'État.
          </p>
        </div>

        {/* Date, Time and Status badges */}
        <div className="flex flex-wrap gap-4 items-center bg-white/[0.02] border border-white/5 rounded-3xl p-4">
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase text-gray-500 tracking-wider">Alerte Nationale</span>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${degradedSectors.length > 0 ? "bg-amber-400" : "bg-emerald-500"}`} />
              <span className="text-xs font-mono font-bold">
                {degradedSectors.length > 0 ? "ATTENTION PARTICULIÈRE" : "VIGILANCE NOMINALE"}
              </span>
            </div>
          </div>
          <div className="h-6 w-[1px] bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase text-gray-500 tracking-wider">Raccordement IA</span>
            <span className="text-xs font-mono text-[#00f0ff] font-bold mt-1 uppercase flex items-center gap-1">
              <Sparkles size={12} /> ACTIF (Souverain)
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (8/12 on large screens) */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* Core National Infrastructure Monitor / Unified State of the Union */}
          <div className="bg-black/40 border border-white/5 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <FileBadge size={60} />
            </div>

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold font-serif text-white uppercase tracking-tight flex items-center gap-2">
                  <Activity size={18} className="text-blue-400" /> Moniteur des Infrastructures Critiques
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Les 5 piliers de la souveraineté physique du pays surveillés en continu.
                </p>
              </div>

              <div className="text-[10px] bg-white/5 px-3 py-1 rounded-full border border-white/5 font-mono text-gray-400">
                5 Zones Surveillées
              </div>
            </div>

            <div className="space-y-4">
              {Object.keys(SECTOR_METRICS).map((sectorKey) => {
                const sectorConfig = SECTOR_METRICS[sectorKey];
                const realSector = infra[sectorKey] || { status: "OPTIMAL", load: 0.45, efficiency: 0.999 };
                const Icon = sectorConfig.icon;

                // Derive nice displays from standard database fields
                const loadPercent = Math.round(realSector.load * 100);
                const efficiencyPercent = (realSector.efficiency * 100).toFixed(2);
                
                let statusColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                let barColor = "bg-emerald-500";
                if (realSector.status === "CRITICAL" || loadPercent > 85) {
                  statusColor = "bg-red-500/10 text-red-400 border-red-500/20 animate-pulse";
                  barColor = "bg-red-500";
                } else if (realSector.status === "DEGRADED" || realSector.status === "OVERCLOCKED" || loadPercent > 70) {
                  statusColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
                  barColor = "bg-amber-500";
                }

                return (
                  <div
                    key={sectorKey}
                    onClick={() => setAiAnalysisTarget(sectorKey)}
                    className={`p-4 rounded-2xl bg-white/[0.01] border transition-all cursor-pointer ${
                      aiAnalysisTarget === sectorKey 
                        ? "border-blue-500/30 bg-blue-500/[0.02]" 
                        : "border-white/5 hover:border-white/10 hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Left Block */}
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${sectorConfig.color} bg-opacity-20 text-white shadow-md`}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-semibold text-white">{sectorConfig.label}</h3>
                            <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${statusColor}`}>
                              {realSector.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed max-w-md">
                            {sectorConfig.desc}
                          </p>
                        </div>
                      </div>

                      {/* Right Block Metrics */}
                      <div className="flex items-center gap-6 justify-between md:justify-end border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
                        <div className="flex flex-col min-w-[80px]">
                          <span className="text-[9px] text-gray-500 uppercase tracking-widest font-black">Charge Global</span>
                          <span className="text-xs font-mono font-bold text-white mt-1">{loadPercent}%</span>
                          <div className="w-20 h-1 bg-white/5 rounded-full mt-1.5 overflow-hidden">
                            <div className={`h-full ${barColor}`} style={{ width: `${Math.min(loadPercent, 100)}%` }} />
                          </div>
                        </div>

                        <div className="flex flex-col items-end">
                          <span className="text-[9px] text-gray-500 uppercase tracking-widest font-black text-right">Efficience</span>
                          <span className="text-xs font-mono text-[#00f0ff] font-bold mt-1">
                            {efficiencyPercent}%
                          </span>
                          <span className="text-[7px] text-gray-500 font-mono mt-1 uppercase">Topologie Stable</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Scientific Evaluation: Legacy vs AI sovereign system */}
          <div className="bg-black/60 border border-white/5 rounded-3xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div>
                <h3 className="font-bold text-base font-serif text-white flex items-center gap-2">
                  <HelpCircle size={18} className="text-[#00f0ff]" /> Pourquoi l'IA réalise-t-elle une meilleure exécution ?
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Analyse des lacunes des systèmes manuels classiques face à nos algorithmes souverains du secteur <span className="text-blue-400 font-bold">{SECTOR_METRICS[aiAnalysisTarget]?.label}</span>.
                </p>
              </div>

              <button
                onClick={() => setShowExplanationDetail(!showExplanationDetail)}
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                {showExplanationDetail ? "Masquer les détails" : "Afficher les détails"}
              </button>
            </div>

            <AnimatePresence mode="popLayout">
              {showExplanationDetail && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Traditional systems panel */}
                    <div className="p-5 rounded-2xl bg-red-950/10 border border-red-500/10 flex flex-col gap-3 relative">
                      <div className="flex items-center gap-2">
                        <TrendingDown className="text-red-400" size={18} />
                        <span className="text-[10px] font-black uppercase text-red-400 tracking-wider">Lacunes du Système Traditionnel</span>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Méthode de Réponse Habituelle</div>
                          <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                            {COMPARATIVE_DATA[aiAnalysisTarget]?.legacyMethod}
                          </p>
                        </div>
                        <div>
                          <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Temps de Réaction Moyen</div>
                          <span className="text-xs font-mono text-red-400 font-bold mt-1">
                            {COMPARATIVE_DATA[aiAnalysisTarget]?.legacyTime}
                          </span>
                        </div>
                        <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10">
                          <span className="text-[8px] text-red-500 uppercase tracking-widest font-black">Vulnérabilité</span>
                          <p className="text-[11px] text-red-200 mt-1 leading-normal italic">
                            "{COMPARATIVE_DATA[aiAnalysisTarget]?.legacyGap}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* AI system panel */}
                    <div className="p-5 rounded-2xl bg-emerald-950/10 border border-emerald-500/10 flex flex-col gap-3 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-xl rounded-full" />
                      <div className="flex items-center gap-2 relative z-10">
                        <TrendingUp className="text-emerald-400" size={18} />
                        <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">Régulation Cybernétique Autonome (IA)</span>
                      </div>
                      <div className="space-y-3 relative z-10">
                        <div>
                          <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Méthode Automatisée</div>
                          <p className="text-xs text-emerald-100 mt-1 leading-relaxed font-medium">
                            {COMPARATIVE_DATA[aiAnalysisTarget]?.aiMethod}
                          </p>
                        </div>
                        <div>
                          <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Vitesse de Résolution</div>
                          <span className="text-xs font-mono text-emerald-400 font-bold mt-1 flex items-center gap-1 animate-pulse">
                            <Zap size={12} /> {COMPARATIVE_DATA[aiAnalysisTarget]?.aiTime}
                          </span>
                        </div>
                        <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                          <span className="text-[8px] text-emerald-500 uppercase tracking-widest font-black">Algorithme d'Exécution</span>
                          <p className="text-[11px] text-emerald-200 mt-1 leading-normal">
                            {COMPARATIVE_DATA[aiAnalysisTarget]?.aiLogic}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Scientific Explanation Footer */}
                  <div className="bg-blue-500/5 border border-blue-500/10 rounded-2xl p-4 flex gap-3">
                    <Sparkles className="text-blue-400 shrink-0 mt-0.5" size={16} />
                    <div>
                      <span className="text-[9px] text-blue-300 uppercase tracking-widest font-black">Démonstration Scientifique du "Comment"</span>
                      <p className="text-xs text-gray-300 mt-1 leading-relaxed font-serif italic">
                        {COMPARATIVE_DATA[aiAnalysisTarget]?.scientificReason}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Column (4/12 on large screens) */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* Morning Briefing Dashboard Card */}
          <div className="bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/10 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00f0ff]/5 blur-2xl rounded-full" />
            
            <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[#00f0ff]">
                <FileText size={18} />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wider font-serif">Le Bulletin du Matin</h3>
                <span className="text-[8px] text-gray-500 uppercase font-mono tracking-widest">Généré à 06:15 CET par la Synthèse IA</span>
              </div>
            </div>

            <div className="space-y-4">
              {degradedSectors.length > 0 ? (
                <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-3">
                  <ShieldAlert className="text-amber-400 shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="text-[8px] font-black uppercase text-amber-400 tracking-wider">Alerte Prioritaire</span>
                    <p className="text-xs text-gray-300 mt-1 leading-tight font-medium">
                      Anomalie détectée sur {degradedSectors.join(", ")}. Résolution proactive recommandée.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex items-start gap-3">
                  <CheckCircle className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="text-[8px] font-black uppercase text-emerald-400 tracking-wider">Sûreté Garantie</span>
                    <p className="text-xs text-gray-300 mt-1 leading-tight font-medium">
                      Aucune rupture majeure détectée. Les micro-oscillations nocturnes ont été absorbées à 100%.
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-2 text-xs">
                <div>
                  <div className="text-[8px] text-gray-500 uppercase font-bold tracking-wider mb-1">Résumé de la Nuit</div>
                  <p className="text-gray-300 leading-relaxed font-serif">
                    Vagues d'équilibrage de charge nominales. Le réseau national d'énergie a subi une légère surtension vers 04h20, amortie en moins de 15 micro-secondes par notre agent central autonome, évitant un black-out localisé de 250k personnes.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-3">
                  <div className="text-[8px] text-gray-500 uppercase font-bold tracking-wider mb-2">Points d'Attention prioritaires du Jour</div>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-gray-300 leading-normal">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0" />
                      <span>Surveiller le taux de charge Télécom (<span className="text-[#00f0ff] font-mono">{(infra?.IT_COMM?.load * 100 || 85).toFixed(0)}%</span>)</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-300 leading-normal">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0" />
                      <span>Simulation cybernétique prévue à 15:00 sur l'eau potable.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Tactical Impact crisis simulator */}
          <div className="bg-black/40 border border-white/5 rounded-3xl p-6">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-3 flex items-center gap-2 font-serif">
              <Zap size={16} className="text-amber-400" /> Simulateur de Menaces & Résolution
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Injectez une perturbation majeure de niveau Ministériel pour tester les capacités de reprise et d'isolation de l'IA en temps réel.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSimulateCrisis("CYBER_ENERGY", "ENERGY")}
                disabled={activeCrisis !== null}
                className={`py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-left border flex flex-col justify-between h-20 transition-all ${
                  activeCrisis === "CYBER_ENERGY"
                    ? "bg-red-500/20 border-red-500 text-white"
                    : "bg-white/5 border-white/5 hover:border-red-500/30 hover:bg-red-950/10 text-gray-300"
                }`}
              >
                <span>Cyber-Attaque Électrique</span>
                <span className="text-[8px] text-gray-500">(ÉNERGIE)</span>
              </button>

              <button
                onClick={() => handleSimulateCrisis("EMP_COMM", "IT_COMM")}
                disabled={activeCrisis !== null}
                className={`py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-left border flex flex-col justify-between h-20 transition-all ${
                  activeCrisis === "EMP_COMM"
                    ? "bg-red-500/20 border-red-500 text-white"
                    : "bg-white/5 border-white/5 hover:border-red-500/30 hover:bg-red-950/10 text-gray-300"
                }`}
              >
                <span>Tempête Solaire EMP</span>
                <span className="text-[8px] text-gray-500">(TÉLÉCOM)</span>
              </button>

              <button
                onClick={() => handleSimulateCrisis("STRIKE_LOGISTICS", "TRANSPORT")}
                disabled={activeCrisis !== null}
                className={`py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-left border flex flex-col justify-between h-20 transition-all ${
                  activeCrisis === "STRIKE_LOGISTICS"
                    ? "bg-red-500/20 border-red-500 text-white"
                    : "bg-white/5 border-white/5 hover:border-red-500/30 hover:bg-red-950/10 text-gray-300"
                }`}
              >
                <span>Grève Chaîne Transports</span>
                <span className="text-[8px] text-gray-500">(TRANS)</span>
              </button>

              <button
                onClick={() => handleSimulateCrisis("POLLUTION_WATER", "WATER")}
                disabled={activeCrisis !== null}
                className={`py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-left border flex flex-col justify-between h-20 transition-all ${
                  activeCrisis === "POLLUTION_WATER"
                    ? "bg-red-500/20 border-red-500 text-white"
                    : "bg-white/5 border-white/5 hover:border-red-500/30 hover:bg-red-950/10 text-gray-300"
                }`}
              >
                <span>Surcharge Stations Eau</span>
                <span className="text-[8px] text-gray-500">(EAU)</span>
              </button>
            </div>

            {/* Crisis resolution live steps output */}
            <AnimatePresence>
              {activeCrisis && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="mt-4 p-4 bg-red-950/10 border border-red-500/20 rounded-2xl flex flex-col gap-3 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black uppercase text-red-400 tracking-widest flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" /> CRITICAL CRISIS IN PROGRESS
                    </span>
                    <button
                      onClick={() => {
                        setActiveCrisis(null);
                        setSimulationLog([]);
                      }}
                      className="text-[9px] text-gray-400 hover:text-white"
                    >
                      Annuler
                    </button>
                  </div>

                  <div className="space-y-3 max-h-[180px] overflow-y-auto custom-scrollbar pr-1">
                    {simulationLog.map((logItem) => (
                      <div key={logItem.step} className="border-l border-white/10 pl-3 py-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[8px] font-bold font-mono px-1 bg-white/10 rounded">{logItem.step}</span>
                          <span className="text-[10px] font-bold text-white uppercase">{logItem.title}</span>
                        </div>
                        <p className="text-[11px] text-gray-300 leading-tight">{logItem.desc}</p>
                        <p className="text-[9px] text-emerald-400 font-medium italic mt-0.5">{logItem.diff}</p>
                      </div>
                    ))}
                  </div>

                  {simulationLog.length >= 3 && (
                    <button
                      onClick={() => handleApplyAiStabilization(aiAnalysisTarget)}
                      className="w-full mt-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold uppercase tracking-widest text-[9px] rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2"
                    >
                      <CheckCircle size={12} /> APPLIQUER LA SOLUTION NOMINALE IA
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secure cabinet decrees dispatch panel */}
          <div className="bg-black/40 border border-white/5 rounded-3xl p-6 flex flex-col gap-4 relative">
            <div>
              <h3 className="font-bold text-sm text-white uppercase tracking-wider font-serif">
                Centre de Transmission des Décrets
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mt-1">
                Diffusez instantanément des directives cryptographiques d'État vers les centres d'autorités régionaux et coordinateurs autonomes.
              </p>
            </div>

            <form onSubmit={handleSendDecree} className="flex gap-2">
              <input
                type="text"
                value={decreeText}
                onChange={(e) => setDecreeText(e.target.value)}
                placeholder="Rédiger une directive ministérielle urgente..."
                className="flex-1 bg-white/[0.02] border border-white/10 focus:border-blue-500 rounded-xl px-4 py-3 text-xs outline-none text-white placeholder-gray-500"
              />
              <button
                type="submit"
                className="p-3 bg-blue-500 hover:bg-blue-600 text-black rounded-xl font-bold font-mono transition-transform active:scale-95 flex items-center justify-center shrink-0 shadow-lg"
              >
                <Send size={16} />
              </button>
            </form>

            <div className="space-y-3 pt-2">
              <span className="text-[8px] font-black uppercase text-gray-500 tracking-wider">Archives Récentes de Conseil d'État</span>
              
              <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar pr-1">
                {dispatches.map((dispatch) => (
                  <div key={dispatch.id} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-blue-400">{dispatch.sender}</span>
                      <span className="text-[8px] font-mono text-gray-600 font-bold uppercase">{dispatch.time}</span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-snug">{dispatch.content}</p>
                    <div className="mt-1 flex items-center justify-end">
                      <span className={`text-[7px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        dispatch.urgency === "CRITICAL" ? "bg-red-500/15 text-red-400" : "bg-blue-500/15 text-blue-400"
                      }`}>
                        {dispatch.urgency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Simplified Help Footer */}
      <div className="mt-6 p-4 bg-white/[0.01] border border-white/5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Clock className="text-gray-500" size={16} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Noyau de Sécurité Souveraine V4.0 • Tous systèmes synchronisés en temps réel
          </span>
        </div>
        <div className="text-[10px] font-mono text-gray-500">
          Actif sous les directives du Conseil d'État
        </div>
      </div>
    </div>
  );
}
