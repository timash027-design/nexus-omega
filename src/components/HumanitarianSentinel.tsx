import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, 
  ShieldCheck, 
  UserCheck, 
  Activity, 
  Flame, 
  Globe, 
  Zap, 
  FileText, 
  Power, 
  XCircle, 
  Heart, 
  AlertTriangle, 
  Loader2, 
  Clock, 
  Eye, 
  MapPin, 
  Terminal,
  Truck,
  TrendingUp,
  Coins,
  Compass,
  Signal,
  Users,
  Timer,
  Hammer,
  Route,
  ZapOff,
  Sliders,
  Search,
  Building2,
  CheckCircle2,
  Radio,
  FileSpreadsheet,
  Layers,
  Sparkles,
  HelpCircle
} from "lucide-react";
import { useStatePersistence } from "../lib/statePersistence";
import Holostage from "./Holostage";

interface BehaviorVector {
  id: string;
  name: string;
  category: "habits" | "physical" | "biometric";
  weight: number;
}

interface InventoryItem {
  name: string;
  category: "Materials" | "Medical" | "Energy" | "Food";
  required: number;
  available: number;
  unit: string;
}

export default function HumanitarianSentinel() {
  const { logSessionEvent } = useStatePersistence();
  const [sentinelLogs, setSentinelLogs] = useState<string[]>([]);
  
  // Tab control
  const [nexusTab, setNexusTab] = useState<'wave_tsunami' | 'dispatch' | 'tracking' | 'criminel' | 'grid' | 'inventories' | 'reconstruction' | 'physical_contingency'>('wave_tsunami');

  // --- GESTION DES CONTINGENCES PHYSIQUES & ATTRIBUTIONS (NEXUS OCCUPATIONAL SAFETY) ---
  const [targetEmployee, setTargetEmployee] = useState<string>("Jean-Pierre Cormier");
  const [employeeStatus, setEmployeeStatus] = useState<"Active Duty" | "Accommodated with Handicap" | "Injured" | "Emergency" | "Safe">("Accommodated with Handicap");
  const [employeeInjurySeverity, setEmployeeInjurySeverity] = useState<number>(6);
  const [employeeFrictionNotes, setEmployeeFrictionNotes] = useState<string>("Fracture de la cheville; exige zéro ascension physique. Nécessite des tâches de télé-opération d'équipements.");
  
  const [failedMaterial, setFailedMaterial] = useState<string>("Optic Fiber Trunk Node B-15");
  const [materialFailureState, setMaterialFailureState] = useState<"Operational" | "Decoupled" | "Complete Material Failure" | "Intermittent Fault">("Complete Material Failure");
  const [materialLocation, setMaterialLocation] = useState<string>("Gaspésie Peninsula, QC");

  const [humanApprovedPlan, setHumanApprovedPlan] = useState<boolean>(false);
  const [optimizedTaskProposal, setOptimizedTaskProposal] = useState<any>(null);
  const [isComputingTaskPlan, setIsComputingTaskPlan] = useState<boolean>(false);

  // --- DOSSIERS CRIMINELS & ENQUÊTES SATELLITAIRES (NEXUS ANALYTICS) ---
  const [crimSuspectName, setCrimSuspectName] = useState<string>("Michel Tremblay");
  const [crimSuspectStatedTime, setCrimSuspectStatedTime] = useState<string>("14:15");
  const [crimSuspectStatedLoc, setCrimSuspectStatedLoc] = useState<string>("Station de Métro Frontenac");
  
  const [crimPaulName, setCrimPaulName] = useState<string>("Paul Legrand");
  const [crimPaulSeenTime, setCrimPaulSeenTime] = useState<string>("14:02");
  const [crimPaulSeenLoc, setCrimPaulSeenLoc] = useState<string>("Banque Nationale - Rue Ste-Catherine");
  
  const [crimTravelDistanceKM, setCrimTravelDistanceKM] = useState<number>(14.5); // satellite route kilometers
  const [crimCalculatedTimeMin, setCrimCalculatedTimeMin] = useState<number>(26); // true travel time with current traffic
  const [crimAnachronismReason, setCrimAnachronismReason] = useState<string>("");
  const [crimIsAnachronismDetected, setCrimIsAnachronismDetected] = useState<boolean>(false);
  const [crimConcordanceTested, setCrimConcordanceTested] = useState<boolean>(false);
  
  // Puzzle Stitching states
  const [crimStitchSuccess, setCrimStitchSuccess] = useState<boolean>(false);
  const [crimPuzzleA, setCrimPuzzleA] = useState<number>(60);
  const [crimPuzzleB, setCrimPuzzleB] = useState<number>(40);
  const [crimEmergentHabitsTrend, setCrimEmergentHabitsTrend] = useState<string>("Tendance émergente: Corridor de transport métropolitain Est-Ouest, ciblage d'infrastructures à haute densité pendant l'heure de pointe.");

  const calculateTimeDiffMinutes = (t1: string, t2: string) => {
    try {
      const [h1, m1] = t1.split(":").map(Number);
      const [h2, m2] = t2.split(":").map(Number);
      if (isNaN(h1) || isNaN(m1) || isNaN(h2) || isNaN(m2)) return 15;
      return Math.abs((h1 * 60 + m1) - (h2 * 60 + m2));
    } catch {
      return 15;
    }
  };

  const handleCheckAnachronism = () => {
    setCrimConcordanceTested(true);
    const timeDiff = calculateTimeDiffMinutes(crimSuspectStatedTime, crimPaulSeenTime);
    
    // travel speed estimation based on distance: e.g. minutes per KM with traffic
    const trafficModifier = trafficIndex === 'SATURÉ' ? 2.5 : trafficIndex === 'MODÉRÉ' ? 1.8 : 1.2;
    const computedTravelTime = Math.round(crimTravelDistanceKM * trafficModifier);
    setCrimCalculatedTimeMin(computedTravelTime);

    if (timeDiff < computedTravelTime) {
      setCrimIsAnachronismDetected(true);
      setCrimAnachronismReason(
        `ANACHRONISME IDENTIFIÉ : Le suspect affirme avoir été à [${crimSuspectStatedLoc}] à ${crimSuspectStatedTime}, soit seulement ${timeDiff} minutes après que [${crimPaulName}] l'ait aperçu/soit présent à [${crimPaulSeenLoc}] à ${crimPaulSeenTime}. Or, d'après les relevés satellitaires différentiels et l'indice de trafic actuel (${trafficIndex}), le temps de trajet minimal est de ${computedTravelTime} minutes. La déclaration constitue un anachronisme physique flagrant de ${computedTravelTime - timeDiff} minutes.`
      );
      addSentinelLog(`ENQUÊTE: Anachronisme détecté dans la déclaration de ${crimSuspectName} (-${computedTravelTime - timeDiff} min).`);
    } else {
      setCrimIsAnachronismDetected(false);
      setCrimAnachronismReason(
        `CONCORDANCE VALIDE : Le temps de parcours calculé de manière proactive par satellite (${computedTravelTime} minutes) est compatible avec la fenêtre de déplacement déclarée de ${timeDiff} minutes entre Point A et Point B.`
      );
      addSentinelLog(`ENQUÊTE: Concordance de temps validée pour le créneau de déplacement de ${crimSuspectName}.`);
    }
  };

  const handleStitchPuzzleCases = () => {
    setCrimStitchSuccess(true);
    addSentinelLog("STITCH: Assemblage de deux dossiers complémentaires (60% + 40% = 100%).");
    addSentinelLog("TREND_EMS: Détection automatique des habitudes de population et des corrélations criminelles.");
  };

  // --- TSUNAMI FORECAST STATES (SATELLITE GROUNDED) ---
  const [tsunamiSource, setTsunamiSource] = useState<string>("Fracture Pacifique - Zone Subduction");
  const [tsunamiInlandDistance, setTsunamiInlandDistance] = useState<number>(680); // meters inland
  const [tsunamiMinutesEta, setTsunamiMinutesEta] = useState<number>(150); // 2h 30m
  const [tsunamiWaveHeight, setTsunamiWaveHeight] = useState<number>(18.5); // meters
  const [selectedIndividualGroup, setSelectedIndividualGroup] = useState<'INDIVIDUAL' | 'GROUP'>('INDIVIDUAL');
  const [cellLocationSector, setCellLocationSector] = useState<string>("Secteur Cotière A-12 (Tofino)");
  const [survivalScore, setSurvivalScore] = useState<number>(94.8);
  const [tsunamiTriggered, setTsunamiTriggered] = useState<boolean>(false);
  const [customInstructions, setCustomInstructions] = useState<string[]>([]);
  
  // --- EMERGENCY DISPATCH STATES ---
  const [dispatchTarget, setDispatchTarget] = useState<string>("Port-Alberni Sector 5");
  const [emergencyType, setEmergencyType] = useState<string>("Trauma Crise & Inondation");
  const [availableAmbulances, setAvailableAmbulances] = useState<number>(18);
  const [availableFirefighters, setAvailableFirefighters] = useState<number>(54);
  const [trafficIndex, setTrafficIndex] = useState<'FLUIDE' | 'MODÉRÉ' | 'SATURÉ'>('MODÉRÉ');
  const [transitTimeMinutes, setTransitTimeMinutes] = useState<number>(4.8);
  const [dispatchedCrews, setDispatchedCrews] = useState<boolean>(false);

  // --- INDIVIDUAL VECTOR MATCHING (FINGERPRINT TRACKING) ---
  const [searchHeight, setSearchHeight] = useState<string>("180cm - 185cm");
  const [searchGait, setSearchGait] = useState<string>("Rapide, appui asymétrique droit");
  const [searchHabits, setSearchHabits] = useState<string>("Fréquentation 08:00 Metro Station, 12:30 Parc Central");
  const [searchConfidence, setSearchConfidence] = useState<number>(98.2);
  const [matchingStatus, setMatchingStatus] = useState<'COMPILING' | 'FOUND' | 'IDLE'>('IDLE');
  const [matchedIdentity, setMatchedIdentity] = useState<string>("ID-VECT-9182: Tremblay, Michel");
  const [notifiedPatrols, setNotifiedPatrols] = useState<boolean>(false);

  // --- HIGH VOLTAGE GRID LINE SOURCING ---
  const [gridLineKM, setGridLineKM] = useState<number>(145);
  const [automationRate, setAutomationRate] = useState<number>(88);
  const [terrainDifficulty, setTerrainDifficulty] = useState<'FACILE' | 'DENSE' | 'MONTAGNEUX'>('DENSE');
  const [gridProjectCost, setGridProjectCost] = useState<number>(174); // Millions
  const [acceleratedAutomation, setAcceleratedAutomation] = useState<boolean>(true);

  // --- INVENTORY FORECASTS ---
  const [selectedInventoryScenario, setSelectedInventoryScenario] = useState<'TSUNAMI' | 'WINTER_STORM' | 'GRID_CRASH'>('TSUNAMI');
  const [inventoryList, setInventoryList] = useState<InventoryItem[]>([]);

  // --- RECONSTRUCTION PLANNER ---
  const [reconstructionPlanLevel, setReconstructionPlanLevel] = useState<1 | 2 | 3>(2);
  const [standingHardwareAssetRatio, setStandingHardwareAssetRatio] = useState<number>(45); // % surviving structure
  const [reconBudgetUSD, setReconBudgetUSD] = useState<number>(31500000);
  const [reconTimelineMonths, setReconTimelineMonths] = useState<number>(8);
  const [requiredProfessionals, setRequiredProfessionals] = useState<string[]>([]);
  const [reconActiveStep, setReconActiveStep] = useState<string>("PLAN_DE_GÉNIE_CIVIL_PRÉPARÉ");

  useEffect(() => {
    addSentinelLog("BOOT: Système NEXUS d'allégement des infrastructures en ligne.");
    addSentinelLog("SATELLITE_LINK: Constellation Canada-Sat Connectivité L4 active.");
    addSentinelLog("GEO_SENSORS: Analyse topographique différentielle 'Avant vs Après' initialisée.");
    addSentinelLog("VECTORS: Base d'empreinte comportementale croisée prête pour l'analyse.");
    loadInventoryData('TSUNAMI');
  }, []);

  // Update inventories based on scenario
  const loadInventoryData = (type: 'TSUNAMI' | 'WINTER_STORM' | 'GRID_CRASH') => {
    let items: InventoryItem[] = [];
    if (type === 'TSUNAMI') {
      items = [
        { name: "Alliages d'acier structurel", category: "Materials", required: 1250, available: 940, unit: "Tons" },
        { name: "Ciment Haute Résilience", category: "Materials", required: 3400, available: 3100, unit: "m³" },
        { name: "Kits de Traitement d'Eau d'Urgence", category: "Medical", required: 5000, available: 4800, unit: "Units" },
        { name: "Rations de Survie Autonomes", category: "Food", required: 25000, available: 22000, unit: "Units" },
        { name: "Générateurs Mobiles Multiphasés", category: "Energy", required: 180, available: 120, unit: "Units" }
      ];
    } else if (type === 'WINTER_STORM') {
      items = [
        { name: "Isolants Thermiques Liquides", category: "Materials", required: 800, available: 800, unit: "Liters" },
        { name: "Batteries de Secours Municipales", category: "Energy", required: 450, available: 310, unit: "Units" },
        { name: "Ensembles Hospitaliers Mobiles", category: "Medical", required: 1200, available: 1150, unit: "Kits" },
        { name: "Unités de Chauffage au Propane-Gaz", category: "Energy", required: 900, available: 750, unit: "Units" }
      ];
    } else {
      items = [
        { name: "Câbles Supraconducteurs Cuivre-Alloy", category: "Materials", required: 4500, available: 3200, unit: "Meters" },
        { name: "Transformateurs de Phase Intelligents", category: "Energy", required: 75, available: 42, unit: "Units" },
        { name: "Batteries de Transition Haute-Tension", category: "Energy", required: 120, available: 95, unit: "Units" },
        { name: "Relais de Transmission Automatiques", category: "Materials", required: 600, available: 580, unit: "Units" }
      ];
    }
    setInventoryList(items);
  };

  const addSentinelLog = (msg: string) => {
    setSentinelLogs(prev => [`[${new Date().toLocaleTimeString()}] NEXUS: ${msg}`, ...prev.slice(0, 18)]);
  };

  // Trigger Tsunami Sat broadcast
  const handleTriggerTsunamiWarning = async () => {
    setTsunamiTriggered(true);
    addSentinelLog(`SAT_TSUNAMI: Anomalie marine majeure détectée à ${tsunamiSource}.`);
    addSentinelLog(`LATENCY_TEST: Diffusion immédiate achevée en 1.0 seconde via la couche satellite.`);
    addSentinelLog(`CELLULAR_TARGETS: Transmission d'alertes personnalisées à chaque citoyen identifié par GPS.`);
    
    // Calculate custom instructions based on group/individual
    const instructions = selectedIndividualGroup === 'INDIVIDUAL' 
      ? [
          "1. ÉVACUATION DIRECTE: Quittez la zone côtière par les hauteurs.",
          "2. CHEMIN D'ÉVASION: Rejoignez le point de rassemblement situé au Sommet Tofino, à 1.4km de votre position actuelle.",
          "3. MOYEN APPROPRIE: Privilégiez la marche rapide sur les voies de crête, les routes d'asphalte sont bloquées par le trafic.",
          "4. APRES LA VAGUE: Restez en hauteur. Attendez la confirmation du satellite NEXUS. L'eau potable sera distribuée à la balise B-4."
        ]
      : [
          "1. MOUVEMENT DE GROUPE: Ne vous séparez pas. Dirigez-vous immédiatement au point de rassemblement de la Côte d'Émeraude.",
          "2. ITINÉRAIRE SÉCURISÉ: Prenez le sentier forestier de contournement Nord. Aucune congestion signalée.",
          "3. RATIONS ET SECOURS: Présentez-vous à la station de secours mobile 04 pour l'attribution des vivres et couvertures.",
          "4. APRES LA VAGUE: Activez vos balises cellulaires. NEXUS suit vos signaux pour guider la patrouille de secours terrestre."
        ];
    setCustomInstructions(instructions);

    // Calculate survival score dynamically
    const modifier = selectedIndividualGroup === 'INDIVIDUAL' ? 3.5 : -2.4;
    const computedScore = parseFloat((92.4 + (tsunamiInlandDistance * 0.005) - (tsunamiWaveHeight * 0.1) + modifier).toFixed(1));
    setSurvivalScore(Math.min(100, Math.max(35, computedScore)));

    await logSessionEvent(
      "NEXUS_TSUNAMI_SIMULATOR_TRIGGERED", 
      `Early Warning issued in 1 second. Source: ${tsunamiSource}. Ingress: ${tsunamiInlandDistance}m`
    );
  };

  // Optimal route dispatch simulator
  const handleOptimizeDispatch = () => {
    setDispatchedCrews(true);
    const multiplier = trafficIndex === 'SATURÉ' ? 2.4 : trafficIndex === 'MODÉRÉ' ? 1.4 : 1.0;
    const baseTime = 2.4;
    const finalTime = parseFloat((baseTime + (availableAmbulances * 0.1) * multiplier).toFixed(1));
    setTransitTimeMinutes(finalTime);
    addSentinelLog(`DISPATCH: Routage optimisé vers ${dispatchTarget}. Embouteillages évités avec succès.`);
    addSentinelLog(`RE-ROUTING: Ambulance la plus proche contactée. Itinéraire optimal transmis aux navigateurs.`);
  };

  // Behavioral profile correlation builder
  const handleCompileIdentityVect = () => {
    setMatchingStatus('COMPILING');
    addSentinelLog("COMPILING: Démarrage de la compilation d'empreintes globales.");
    addSentinelLog("VECT_CROSS: Croisement des empreintes physiques avec les habitudes quotidiennes.");
    
    setTimeout(() => {
      setMatchingStatus('FOUND');
      setSearchConfidence(parseFloat((96.5 + Math.random() * 3).toFixed(1)));
      addSentinelLog(`CORRELATION: Correspondance unique trouvée avec un taux de probabilité de ${searchConfidence}%.`);
      addSentinelLog(`TARGET_IDENTIFIED: Localisation du terminal GPS associée à l'identité ${matchedIdentity}.`);
    }, 2000);
  };

  const handleNotifyPatrols = () => {
    setNotifiedPatrols(true);
    addSentinelLog(`PATROUILLE: Notification prioritaire envoyée aux voitures de patrouille dans le secteur.`);
    addSentinelLog(`VOITURE_PATROUILLE_04: Reçu l'ordre d'intercepter avec les coordonnées structurelles exactes.`);
  };

  // High Voltage grid lines calculator
  const handleCalculateGridCost = () => {
    const terrainMulti = terrainDifficulty === 'MONTAGNEUX' ? 2.1 : terrainDifficulty === 'DENSE' ? 1.4 : 1.0;
    const automationSavings = acceleratedAutomation ? 0.82 : 1.0;
    const cost = parseFloat((gridLineKM * 1.55 * terrainMulti * automationSavings).toFixed(1));
    setGridProjectCost(cost);
    addSentinelLog(`GRID: Nouvelle ligne à haute tension planifiée de ${gridLineKM} KM.`);
    addSentinelLog(`AUTOMATION: Niveau d'automatisation accéléré à ${automationRate}%. Économie de routage appliquée.`);
  };

  // Reconstruction Planner Calculator
  const handleReconstructionPlanChange = (planNum: 1 | 2 | 3) => {
    setReconstructionPlanLevel(planNum);
    const standingFactor = (100 - standingHardwareAssetRatio) * 0.01;
    
    let budget = 0;
    let timeline = 0;
    let profs: string[] = [];

    if (planNum === 1) {
      // Conservative/Standard plan
      budget = Math.round(18000000 * standingFactor);
      timeline = Math.round(14 * standingFactor) || 3;
      profs = ["Ingénieurs Civils", "Opérateurs Réseau", "Cadres d'Assurance"];
      setReconActiveStep("CONSTRUCTION_MUNICIPALE_CLASSIQUE");
    } else if (planNum === 2) {
      // Accelerated Hybrid Automation
      budget = Math.round(35000000 * standingFactor);
      timeline = Math.round(8 * standingFactor) || 2;
      profs = ["Développeurs NEXUS", "Automatiens Système", "Ingénieurs Télécom", "Conducteurs de Chantier"];
      setReconActiveStep("DÉPLOIEMENT_AUTOMATIQUE_PRÉPARÉ");
    } else {
      // Priority Absolute Automation
      budget = Math.round(62000000 * standingFactor);
      timeline = Math.round(4 * standingFactor) || 1;
      profs = ["Architectes Robotiques", "Directeurs Cybernétiques", "Opérateurs Drone Multi-Spectre"];
      setReconActiveStep("LANCEMENT_CONTRÔLE_DRONE_HYPERLARGE");
    }

    setReconBudgetUSD(budget);
    setReconTimelineMonths(timeline);
    setRequiredProfessionals(profs);
    addSentinelLog(`RECON_STATE: Sélection du Plan logique de reconstruction numéro ${planNum}.`);
  };

  return (
    <div id="nexus-sovereign-sentinel-dashboard" className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
      
      {/* LEFT COLUMN: ACTIVE CAPABILITY TABS & SIDEBAR INPUT CONTROLS */}
      <div className="lg:col-span-4 flex flex-col gap-6 overflow-hidden max-h-full">
        <Holostage className="p-6 flex flex-col min-h-0 flex-1 border border-white/10 bg-black/40 rounded-3xl relative">
          
          {/* Dashboard HUD header */}
          <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00f0ff]"></span>
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] font-black tracking-[0.3em] uppercase text-white font-sans">NEXUS SOVEREIGN</span>
                <span className="text-[7.5px] text-gray-500 font-mono tracking-wider">ALLÉGEMENT & PROACTIVITÉ</span>
              </div>
            </div>
            <span className="text-[7px] px-2 py-0.5 bg-cyan-900/40 border border-[#00f0ff]/30 text-[#00f0ff] rounded font-mono font-black">
              CANADA SAT V10.4
            </span>
          </div>

          <p className="text-[10px] text-gray-400 mb-4 font-semibold leading-relaxed font-sans">
            L'intelligence artificielle dédiée à l'allégement des infrastructures canadiennes, calculant le routage, les alertes tsunami en direct et les empreintes comportementales uniques. No more tedious manual searching.
          </p>

          {/* Sub Navigation menu grids */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-1 mb-4 p-1 bg-white/[0.02] rounded-xl border border-white/5">
            {[
              { id: 'wave_tsunami', label: 'Tsunami', icon: Compass },
              { id: 'dispatch', label: 'Dépêche', icon: Truck },
              { id: 'tracking', label: 'Empreinte', icon: Search },
              { id: 'criminel', label: 'Enquêtes', icon: ShieldAlert },
              { id: 'grid', label: 'Lignes HT', icon: Zap },
              { id: 'inventories', label: 'Inventaire', icon: FileSpreadsheet },
              { id: 'reconstruction', label: 'Reconst.', icon: Hammer },
              { id: 'physical_contingency', label: 'Urgence Phys.', icon: ShieldCheck },
            ].map(tab => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setNexusTab(tab.id as any);
                    if (tab.id === 'inventories') {
                      loadInventoryData(selectedInventoryScenario);
                    }
                    addSentinelLog(`VIEW_CHANGE: Navigation vers le module [${tab.label.toUpperCase()}].`);
                  }}
                  className={`py-2 rounded-lg text-[8.5px] font-bold tracking-wider uppercase transition-all flex flex-col items-center gap-1.5
                    ${nexusTab === tab.id 
                      ? 'bg-[#00f0ff] text-black font-black shadow-[0_0_12px_rgba(0,240,255,0.4)]' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <TabIcon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* DYNAMIC SETTINGS FORM IN SAT CONTROLLER */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1.5 scrollbar-thin scrollbar-thumb-white/10">
            
            {/* TSUNAMI INPUT FORM */}
            {nexusTab === 'wave_tsunami' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-[8px] font-black text-[#00f0ff] mt-1 tracking-widest uppercase block">Données & Capteurs Marins</span>
                
                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Foyer Tectonique de l'Onde</label>
                  <input 
                    type="text" 
                    value={tsunamiSource} 
                    onChange={e => setTsunamiSource(e.target.value)} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono font-bold text-white focus:outline-none focus:border-[#00f0ff]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider">Pénétration Terrestre Prévue</label>
                    <span className="text-[10px] font-mono font-black text-[#00f0ff]">{tsunamiInlandDistance}m</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="1500" 
                    step="20"
                    value={tsunamiInlandDistance} 
                    onChange={e => setTsunamiInlandDistance(parseInt(e.target.value))} 
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider">Hauteur de Vagues Estimée</label>
                    <span className="text-[10px] font-mono font-black text-amber-400">{tsunamiWaveHeight}m</span>
                  </div>
                  <input 
                    type="range" 
                    min="3.0" 
                    max="45.0" 
                    step="0.5"
                    value={tsunamiWaveHeight} 
                    onChange={e => setTsunamiWaveHeight(parseFloat(e.target.value))} 
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Type de Ciblage Cytotactique</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['INDIVIDUAL', 'GROUP'].map(type => (
                      <button
                        key={type}
                        onClick={() => setSelectedIndividualGroup(type as any)}
                        className={`py-2 rounded-lg border text-[8.5px] font-black transition-all uppercase tracking-wider
                          ${selectedIndividualGroup === type 
                            ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff]' 
                            : 'bg-white/[0.01] border-white/5 text-gray-500'
                          }
                        `}
                      >
                        {type === 'INDIVIDUAL' ? 'Solo (Individu)' : 'Groupe Rallie'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Secteur / Signal GPS de Réception</label>
                  <input 
                    type="text" 
                    value={cellLocationSector} 
                    onChange={e => setCellLocationSector(e.target.value)} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono font-bold text-white focus:outline-none focus:border-[#00f0ff]" 
                  />
                </div>

                <button 
                  onClick={handleTriggerTsunamiWarning}
                  className="w-full py-3 bg-[#00f0ff] hover:opacity-90 text-black text-[9px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_12px_rgba(0,240,255,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Compass size={13} />
                  Calculer & Diffuser en 1 Sec
                </button>
              </div>
            )}

            {/* DISPATCH IMPUTS */}
            {nexusTab === 'dispatch' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-[8px] font-black text-emerald-400 mt-1 tracking-widest uppercase block">Logistique de Secours Rapides</span>
                
                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Zone / Lieu du Sinistre</label>
                  <input 
                    type="text" 
                    value={dispatchTarget} 
                    onChange={e => setDispatchTarget(e.target.value)} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono font-bold text-white focus:outline-none focus:border-emerald-400" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-gray-500 uppercase block">Ambulances Dispos</label>
                    <input 
                      type="number" 
                      value={availableAmbulances} 
                      onChange={e => setAvailableAmbulances(parseInt(e.target.value) || 0)} 
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] font-mono text-center text-white" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-gray-500 uppercase block">Pompiers Dispos</label>
                    <input 
                      type="number" 
                      value={availableFirefighters} 
                      onChange={e => setAvailableFirefighters(parseInt(e.target.value) || 0)} 
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] font-mono text-center text-white" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Niveau de Circulation Routière</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['FLUIDE', 'MODÉRÉ', 'SATURÉ'].map(level => (
                      <button
                        key={level}
                        onClick={() => setTrafficIndex(level as any)}
                        className={`py-1.5 rounded-lg border text-[8px] font-black tracking-wider uppercase transition-all
                          ${trafficIndex === level 
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-extrabold' 
                            : 'bg-white/[0.01] border-white/5 text-gray-500'
                          }
                        `}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleOptimizeDispatch}
                  className="w-full py-3 bg-emerald-500 text-black hover:opacity-90 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Truck size={13} />
                  Optimiser Dépêche Immédiate
                </button>
              </div>
            )}

            {/* FINGERPRINT TRACKING INPUTS */}
            {nexusTab === 'tracking' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black text-amber-400 tracking-widest uppercase">Corrélations d'Empreinte</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Couche Corporelle (Métrique)</label>
                  <input 
                    type="text" 
                    value={searchHeight} 
                    onChange={e => setSearchHeight(e.target.value)} 
                    placeholder="ex: 180cm, démarche asymétrique"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono font-bold text-white focus:outline-none focus:border-amber-400" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Couche Comportementale</label>
                  <input 
                    type="text" 
                    value={searchGait} 
                    onChange={e => setSearchGait(e.target.value)} 
                    placeholder="ex: Rythme rapide"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono font-bold text-white focus:outline-none focus:border-amber-400" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Habitudes Recoupées</label>
                  <textarea 
                    value={searchHabits} 
                    onChange={e => setSearchHabits(e.target.value)} 
                    rows={2}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono font-bold text-white focus:outline-none focus:border-amber-400 resize-none" 
                  />
                </div>

                <button 
                  onClick={handleCompileIdentityVect}
                  disabled={matchingStatus === 'COMPILING'}
                  className="w-full py-3 bg-amber-500 text-black hover:opacity-90 disabled:opacity-50 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_12px_rgba(245,158,11,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {matchingStatus === 'COMPILING' ? (
                    <>
                      <Loader2 size={13} className="animate-spin" />
                      Compilation en cours...
                    </>
                  ) : (
                    <>
                      <Search size={13} />
                      Croiser Habitudes & Profil
                    </>
                  )}
                </button>
              </div>
            )}

            {/* CRIMINEL & DOSSIERS D'ENQUÊTE INPUTS */}
            {nexusTab === 'criminel' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black text-[#00f0ff] tracking-widest uppercase">Analyse de Déplacement Satellitaire & Anachronismes</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse"></span>
                </div>

                <div className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-3">
                  <span className="text-[7.5px] font-black uppercase text-gray-500 tracking-wider block">1. Déclaration du Prévenu</span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[7.5px] font-bold text-gray-500 uppercase tracking-wider block">ID/Nom Prévenu</label>
                      <input 
                        type="text" 
                        value={crimSuspectName} 
                        onChange={e => setCrimSuspectName(e.target.value)} 
                        className="w-full bg-black/60 border border-white/5 rounded-lg px-2 py-1 text-[9px] font-mono text-white focus:border-[#00f0ff]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[7.5px] font-bold text-gray-500 uppercase tracking-wider block">Heures Déco.</label>
                      <input 
                        type="text" 
                        value={crimSuspectStatedTime} 
                        onChange={e => setCrimSuspectStatedTime(e.target.value)} 
                        className="w-full bg-black/60 border border-white/5 rounded-lg px-2 py-1 text-[9px] font-mono text-white focus:border-[#00f0ff]"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[7.5px] font-bold text-gray-500 uppercase tracking-wider block">Lieu de Présence Affirmé</label>
                    <input 
                      type="text" 
                      value={crimSuspectStatedLoc} 
                      onChange={e => setCrimSuspectStatedLoc(e.target.value)} 
                      className="w-full bg-black/60 border border-white/5 rounded-lg px-2 py-1 text-[9px] font-mono text-white focus:border-[#00f0ff]"
                    />
                  </div>
                </div>

                <div className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-3">
                  <span className="text-[7.5px] font-black uppercase text-gray-500 tracking-wider block">2. Point de Repère (Victime/Témoin)</span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[7.5px] font-bold text-gray-500 uppercase tracking-wider block">Nom Victime / Paul</label>
                      <input 
                        type="text" 
                        value={crimPaulName} 
                        onChange={e => setCrimPaulName(e.target.value)} 
                        className="w-full bg-black/60 border border-white/5 rounded-lg px-2 py-1 text-[9px] font-mono text-white focus:border-red-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[7.5px] font-bold text-gray-500 uppercase tracking-wider block">Rendez-vous / Vu</label>
                      <input 
                        type="text" 
                        value={crimPaulSeenTime} 
                        onChange={e => setCrimPaulSeenTime(e.target.value)} 
                        className="w-full bg-black/60 border border-white/5 rounded-lg px-2 py-1 text-[9px] font-mono text-white focus:border-red-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[7.5px] font-bold text-gray-500 uppercase tracking-wider block">Lieu du Délit / Présence Mapped</label>
                    <input 
                      type="text" 
                      value={crimPaulSeenLoc} 
                      onChange={e => setCrimPaulSeenLoc(e.target.value)} 
                      className="w-full bg-black/60 border border-white/5 rounded-lg px-2 py-1 text-[9px] font-mono text-white focus:border-red-400"
                    />
                  </div>
                </div>

                <div className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-2">
                  <div className="flex justify-between items-center text-[7.5px] font-bold text-gray-500 uppercase tracking-wider">
                    <span>Distance Routière Calculée (Satellite)</span>
                    <span className="text-[9px] font-mono font-black text-[#00f0ff]">{crimTravelDistanceKM} KM</span>
                  </div>
                  <input 
                    type="range" 
                    min="1.0" 
                    max="50.0" 
                    step="0.5"
                    value={crimTravelDistanceKM} 
                    onChange={e => setCrimTravelDistanceKM(parseFloat(e.target.value))} 
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                  />
                  <div className="flex justify-between items-center text-[7.5px] text-gray-400 font-mono">
                    <span>État Congestion Local :</span>
                    <span className="text-emerald-400 font-bold">{trafficIndex}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={handleCheckAnachronism}
                    className="py-3 bg-[#00f0ff] text-black hover:opacity-90 text-[8.5px] font-black uppercase tracking-wider rounded-xl transition-all shadow-[0_0_12px_rgba(0,240,255,0.3)] flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <ShieldAlert size={12} />
                    Anachronisme
                  </button>

                  <button 
                    onClick={handleStitchPuzzleCases}
                    className="py-3 bg-purple-600 text-white hover:opacity-90 text-[8.5px] font-black uppercase tracking-wider rounded-xl transition-all shadow-[0_0_12px_rgba(168,85,247,0.3)] flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Layers size={12} />
                    Assemblage 60/40
                  </button>
                </div>
              </div>
            )}

            {/* GRILLES DE TRANSMISSION ACCÉLÉRÉES */}
            {nexusTab === 'grid' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-[8px] font-black text-yellow-400 mt-1 tracking-widest uppercase block font-mono">Transmission Haute Tension</span>
                
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider">Distance Tracé Planifié</label>
                    <span className="text-[10px] font-mono font-black text-yellow-400">{gridLineKM} KM</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="1000" 
                    step="10"
                    value={gridLineKM} 
                    onChange={e => setGridLineKM(parseInt(e.target.value))} 
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider">Taux d'Automatisation de Route</label>
                    <span className="text-[10px] font-mono font-black text-yellow-400">{automationRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="100" 
                    step="2"
                    value={automationRate} 
                    onChange={e => setAutomationRate(parseInt(e.target.value))} 
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Densité de Relief Environnemental</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['FACILE', 'DENSE', 'MONTAGNEUX'].map(level => (
                      <button
                        key={level}
                        onClick={() => setTerrainDifficulty(level as any)}
                        className={`py-1 rounded border text-[8px] font-black tracking-wider uppercase transition-all
                          ${terrainDifficulty === level 
                            ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400' 
                            : 'bg-white/[0.01] border-white/5 text-gray-500'
                          }
                        `}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-white/[0.01] border border-white/5 rounded-xl">
                  <span className="text-[8.5px] font-bold text-gray-400 uppercase">Automatisation active d'aide</span>
                  <input 
                    type="checkbox" 
                    checked={acceleratedAutomation} 
                    onChange={e => setAcceleratedAutomation(e.target.checked)}
                    className="w-4 h-4 rounded text-yellow-500 focus:ring-yellow-500 cursor-pointer"
                  />
                </div>

                <button 
                  onClick={handleCalculateGridCost}
                  className="w-full py-3 bg-yellow-400 text-black hover:opacity-90 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_12px_rgba(251,191,36,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap size={13} />
                  Projeter Tracé Optimal
                </button>
              </div>
            )}

            {/* INVENTAIRES PROACTIFS */}
            {nexusTab === 'inventories' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-[8px] font-black text-indigo-400 mt-1 tracking-widest uppercase block">Inventaires Proactifs Soulevés</span>
                
                <div className="space-y-2">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block">Sélectionner le Cas Type</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'TSUNAMI', label: 'Tsunami' },
                      { id: 'WINTER_STORM', label: 'Blizzard' },
                      { id: 'GRID_CRASH', label: 'Crash HT' }
                    ].map(item => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedInventoryScenario(item.id as any);
                          loadInventoryData(item.id as any);
                          addSentinelLog(`INVENT_LOAD: Calcul proactif chargé pour [${item.label}].`);
                        }}
                        className={`py-1.5 rounded border text-[8px] font-bold tracking-wider uppercase transition-all
                          ${selectedInventoryScenario === item.id 
                            ? 'bg-indigo-500/10 border-indigo-400 text-indigo-400 font-extrabold' 
                            : 'bg-white/[0.01] border-white/5 text-gray-500'
                          }
                        `}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-[9px] text-gray-400 leading-normal font-medium italic">
                  NEXUS calcule automatiquement l'inventaire nécessaire de manière proactive sans recherche fastidieuse.
                </p>
              </div>
            )}

            {/* LOGICAL RECONSTRUCTION PLANS */}
            {nexusTab === 'reconstruction' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-[8px] font-black text-purple-400 mt-1 tracking-widest uppercase block font-mono">Planification Post-Sinistre</span>
                
                <div className="space-y-2">
                  <label className="text-[8.5px] font-bold text-gray-500 uppercase block tracking-wider">Sélectionner la Stratégie Souhaitée</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map(planNum => (
                      <button
                        key={planNum}
                        onClick={() => handleReconstructionPlanChange(planNum as any)}
                        className={`py-2 rounded-lg border text-[8.5px] font-black transition-all
                          ${reconstructionPlanLevel === planNum 
                            ? 'bg-purple-500/10 border-purple-400 text-purple-400' 
                            : 'bg-white/[0.01] border-white/5 text-gray-500'
                          }
                        `}
                      >
                        Plan {planNum}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider">Infrastructures Restantes En Place</label>
                    <span className="text-[10px] font-mono font-black text-purple-400">{standingHardwareAssetRatio}% En Place</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="90" 
                    step="5"
                    value={standingHardwareAssetRatio} 
                    onChange={e => {
                      setStandingHardwareAssetRatio(parseInt(e.target.value));
                      // Refresh budget with current plan logic
                      setTimeout(() => handleReconstructionPlanChange(reconstructionPlanLevel), 50);
                    }}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-400"
                  />
                </div>
              </div>
            )}

            {/* PHYSICAL CONTINGENCY FORM */}
            {nexusTab === 'physical_contingency' && (
              <div className="space-y-4 p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-[8px] font-black text-cyan-400 mt-1 tracking-widest uppercase block font-mono">Planificateur de Sécurité & Attribution Terrains</span>
                
                {/* Employee inputs */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider block">Sélection de l'Employé Terrain</label>
                    <span className="text-[7.5px] text-cyan-400 font-mono">ID: EMP-8942</span>
                  </div>
                  <input 
                    type="text" 
                    value={targetEmployee}
                    onChange={e => setTargetEmployee(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 font-mono text-[10px] text-white"
                    placeholder="Nom de l'employé..."
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Statut Médical</label>
                      <select 
                        value={employeeStatus}
                        onChange={e => setEmployeeStatus(e.target.value as any)}
                        className="w-full bg-black/60 border border-white/10 rounded-lg p-1.5 font-mono text-[9px] text-white"
                      >
                        <option value="Active Duty">Active Duty</option>
                        <option value="Accommodated with Handicap">Handicap Accommodated</option>
                        <option value="Injured">Injured (Blessé)</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Safe">Safe</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Gravité Level (1-10)</label>
                      <input 
                        type="number"
                        min="1"
                        max="10"
                        value={employeeInjurySeverity}
                        onChange={e => setEmployeeInjurySeverity(parseInt(e.target.value))}
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 font-mono text-[9px] text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Limitations Physiques & Adaptations</label>
                    <textarea 
                      value={employeeFrictionNotes}
                      onChange={e => setEmployeeFrictionNotes(e.target.value)}
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2 font-mono text-[9.5px] text-white"
                      placeholder="Indiquez les contraintes de santé ou handicaps..."
                    />
                  </div>
                </div>

                <div className="border-t border-white/5 pt-3.5 space-y-2.5">
                  {/* Material failure inputs */}
                  <div className="flex justify-between items-center">
                    <label className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider block">Panne Équipements / Matériaux</label>
                    <span className="text-[7.5px] text-red-400 font-mono">DÉFAILLANCE ACTIVE</span>
                  </div>
                  <input 
                    type="text" 
                    value={failedMaterial}
                    onChange={e => setFailedMaterial(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 font-mono text-[10px] text-white"
                    placeholder="Équipement en panne..."
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block mb-1">État Physique</label>
                      <select 
                        value={materialFailureState}
                        onChange={e => setMaterialFailureState(e.target.value as any)}
                        className="w-full bg-black/60 border border-white/10 rounded-lg p-1.5 font-mono text-[9px] text-white"
                      >
                        <option value="Operational">Opérationnel</option>
                        <option value="Decoupled">Couplage rompu</option>
                        <option value="Complete Material Failure">Complete Failure</option>
                        <option value="Intermittent Fault">Intermittent Fault</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Localisation Géo</label>
                      <input 
                        type="text"
                        value={materialLocation}
                        onChange={e => setMaterialLocation(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 font-mono text-[9px] text-white"
                        placeholder="Emplacement..."
                      />
                    </div>
                  </div>
                </div>

                {/* Human in the loop toggle */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-black text-gray-300 uppercase">Validation Humaine Active</span>
                    <span className="text-[7px] text-gray-500 uppercase">Human-in-the-loop strict auditing</span>
                  </div>
                  <input 
                    type="checkbox"
                    checked={humanApprovedPlan}
                    onChange={e => {
                      setHumanApprovedPlan(e.target.checked);
                      addSentinelLog(`HUMAN_AUDIT: Validation humaine passée à [${e.target.checked ? "APPROUVÉ" : "REJETÉ"}].`);
                    }}
                    className="w-4 h-[#10] bg-white/15 border-white/10 rounded accent-cyan-400 cursor-pointer"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsComputingTaskPlan(true);
                    addSentinelLog(`NEXUS_CALC: Lancement du moteur de résolution d'attributions physiques pour ${targetEmployee}.`);
                    setTimeout(() => {
                      setIsComputingTaskPlan(false);
                      // Set an elegant optimized plan showing how the employee has been routed
                      setOptimizedTaskProposal({
                        assignedTask: (employeeStatus === "Accommodated with Handicap" || employeeStatus === "Injured")
                          ? "CONTRÔLE DE RENDU HUD & SURVEILLANCE DRONE DU NŒUD SANS EFFORT"
                          : "LOCAL REPAIR / COUPLAGE ACTEUR DE TERRAIN VIA COUVERTURE COMPACTE",
                        executionDensity: "24% (MINIMALIST EX-POST BOUNDS)",
                        renderingPotential: "98.7% HIGH FIDELITY",
                        recommendedGear: ["Drone de balayage L-12", "Moniteur tactique poignet", "Gilets anti-friction"],
                        vulnerabilityMitigated: "Évite tout danger d'escalade physique ou chute de pylône."
                      });
                      addSentinelLog(`NEXUS_RESOLVED: Attributions optimales assignées en tenant compte de la criticité L7.`);
                    }, 1200);
                  }}
                  className="w-full py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 text-cyan-400 hover:text-white rounded-xl text-[9px] font-black uppercase transition-all flex items-center justify-center gap-1.5 mt-2"
                >
                  {isComputingTaskPlan ? (
                    <>
                      <Loader2 size={11} className="animate-spin" />
                      Calcul d'optimisation en cours...
                    </>
                  ) : (
                    "PROPOSER UN PLAN RAISONNÉ"
                  )}
                </button>
              </div>
            )}

          </div>

        </Holostage>
      </div>

      {/* RIGHT COLUMN: HIGH FIDELITY DIAGRAM, SIMULATION MAPS & PERFORMANCE GAUGES */}
      <div className="lg:col-span-8 flex flex-col gap-6 overflow-hidden max-h-full">
        <Holostage className="p-8 flex flex-col min-h-0 flex-1 relative overflow-hidden justify-between border border-white/10 bg-black/40 rounded-3xl">
          
          {/* Main Visual Telemetry Deck HUD Banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-5 border-b border-white/5">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-pulse" />
                <h1 className="text-[14px] font-black text-white uppercase tracking-[0.25em] font-sans">
                  CONSOLE DE TRAITEMENT SATELLITAIRE NEXUS
                </h1>
              </div>
              <p className="text-xs text-gray-400 font-medium font-mono">
                Résolution Active: <span className="font-bold text-[#00f0ff] uppercase">
                  {nexusTab === 'wave_tsunami' ? "Alerte Précoce Tsunami Sat" 
                   : nexusTab === 'dispatch' ? "Routage d'Urgence sans Traffic"
                   : nexusTab === 'tracking' ? "Vecteurs d'Empreinte Comportementale"
                   : nexusTab === 'grid' ? "Calcul de Lignes Haute-Tension"
                   : nexusTab === 'inventories' ? "Inventaires Proactifs Modélisés"
                   : "Reconstruction Logique d'Infrastructures Nominales"}
                </span>
              </p>
            </div>
            
            <div className="text-right flex flex-col shrink-0">
              <span className="text-[7px] font-black text-gray-500 uppercase tracking-widest">DIAGNOSTIC SOUVERAIN</span>
              <span className="text-sm font-mono font-black text-emerald-400 tracking-wider">ALLÉGEMENT MAXIMAL</span>
            </div>
          </div>

          {/* DYNAMIC TWO-PANEL INTERACTIVE VISUAL CANVAS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 flex-1 overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-white/10">
            
            {/* LEFT INNER PANEL: CALCULATED QUANTITIES & VECTOR DETAILS */}
            <div className="bg-black/80 p-6 rounded-3xl border border-white/5 space-y-5 flex flex-col justify-between">
              
              {/* WAVE TSUNAMI OUTPUT */}
              {nexusTab === 'wave_tsunami' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Compass size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Indicateurs Toptographiques</span>
                  </div>
                  
                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Scénario de Déplacement Global Proactif
                  </h3>

                  <div className="space-y-2 text-[10.5px] font-mono text-gray-300 leading-relaxed">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                      <span className="text-gray-500 uppercase font-bold text-[9px] block">État Physique du Terrain :</span>
                      <p className="text-white font-medium mt-1">
                        Topographie côtière scannée via satellite "Avant vs Après". Protection côtière modélisée de manière proactive.
                      </p>
                    </div>

                    <div className="p-3 bg-white/[0.02] border border-[#00f0ff]/20 rounded-xl">
                      <span className="text-cyan-400 uppercase font-bold text-[9px] block">Calcul de Propagation :</span>
                      <p className="text-gray-300 mt-1 leading-normal">
                        Entrée de l'onde dans les terres estimée à <strong className="text-white font-black">{tsunamiInlandDistance} mètres</strong> avec un impact de vague de <strong className="text-white font-black">{tsunamiWaveHeight}m de haut</strong>.
                      </p>
                    </div>

                    <div className="p-3 bg-white/[0.01] border border-amber-500/20 rounded-xl text-amber-400">
                      <span className="font-bold text-[9px] uppercase block">Avis d'Alerte Diffusé :</span>
                      <span>Délai de notification : <strong>1 seconde</strong> après détection sous-marine globale.</span>
                    </div>
                  </div>
                </div>
              )}

              {/* EMERGENCY DISPATCH OUTPUT */}
              {nexusTab === 'dispatch' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Truck size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Routage d'Urgence Intelligent</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Acheminement Optimal & Anti-Trafic
                  </h3>

                  <div className="space-y-2.5 text-[10px] font-mono text-gray-300">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                      <span className="text-gray-500 uppercase font-bold text-[8.5px] block">Lieu Cible :</span>
                      <span className="text-white font-bold text-xs">{dispatchTarget}</span>
                    </div>

                    <div className="p-3 bg-[#10b981]/5 border border-emerald-500/20 rounded-xl">
                      <span className="text-emerald-400 uppercase font-bold text-[8.5px] block">Évitement de Congestion :</span>
                      <p className="text-gray-200 mt-1 leading-normal">
                        NEXUS reroute les ambulances afin d'éviter la congestion routière indexée comme <span className="font-bold">{trafficIndex}</span>. Temps d'acheminement calculé : <span className="text-white font-black">{transitTimeMinutes} minutes</span>.
                      </p>
                    </div>

                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-gray-400">
                      <span className="text-gray-500 uppercase font-bold text-[8.5px] block">Dépêche Ambulancière :</span>
                      <p className="mt-1">
                        Les équipes sont automatiquement averties en temps réel de l'état topologique et du problème médical exact auquel ils feront face.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* INDIVIDUAL TRACKING FINGERPRINT OUTPUT */}
              {nexusTab === 'tracking' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Sparkles size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Compilations d'Habitudes</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Corrélations de Profil Global
                  </h3>

                  {matchingStatus === 'IDLE' && (
                    <div className="text-center p-8 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col items-center gap-3">
                      <Users className="text-gray-600 animate-pulse" size={28} />
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                        Awaiting correlation inputs to compile unique vector fingerprint.
                      </p>
                    </div>
                  )}

                  {matchingStatus !== 'IDLE' && (
                    <div className="space-y-3 font-mono text-[10px]">
                      <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                        <span className="text-amber-400 font-extrabold uppercase text-[8.5px] block">Empreinte Unique Compilée :</span>
                        <p className="text-white font-bold mt-1.5">{matchedIdentity}</p>
                        <div className="flex justify-between text-[9px] text-gray-400 mt-2">
                          <span>Confiance de Recoupement :</span>
                          <span className="text-emerald-400 font-bold">{searchConfidence}% Probabilité</span>
                        </div>
                      </div>

                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-1.5 text-gray-300">
                        <p><strong>Habitudes identifiées:</strong> {searchHabits}</p>
                        <p><strong>Métrique de marche:</strong> {searchGait}</p>
                        <p><strong>Description Métrique:</strong> {searchHeight}</p>
                      </div>

                      <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl text-gray-400">
                        <span className="text-[#00f0ff] uppercase text-[8px] font-bold block">Status Transmis :</span>
                        Positions gps de l'individu uniques croisées pour opportunités de secours.
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* DOSSIERS CRIMINELS & COUPLING OUTPUT */}
              {nexusTab === 'criminel' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#00f0ff]">
                    <ShieldAlert size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Analyse Probabiliste Criminelle</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Diagnostic d'Anachronisme Spatio-temporel
                  </h3>

                  {!crimConcordanceTested && !crimStitchSuccess && (
                    <div className="text-center p-8 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col items-center gap-3">
                      <ShieldAlert className="text-gray-600 animate-pulse" size={28} />
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                        En attente d'évaluation de concordance ou d'assemblage 60/40.
                      </p>
                    </div>
                  )}

                  {crimConcordanceTested && (
                    <div className="space-y-3 font-mono text-[10px]">
                      <div className={`p-3 rounded-xl border ${crimIsAnachronismDetected ? 'bg-red-500/10 border-red-500/30 text-red-300' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'}`}>
                        <span className="font-extrabold uppercase text-[8.5px] block">Rapport Temporel d'Itinéraire :</span>
                        <p className="text-white mt-1.5 leading-relaxed text-[10px]">{crimAnachronismReason}</p>
                        
                        <div className="flex justify-between text-[9px] text-gray-400 mt-2 border-t border-white/5 pt-1.5">
                          <span>Écart Temporel Déclaré :</span>
                          <span className="text-white font-bold">
                            {calculateTimeDiffMinutes(crimSuspectStatedTime, crimPaulSeenTime)} Minutes
                          </span>
                        </div>
                        <div className="flex justify-between text-[9px] text-gray-400 mt-1">
                          <span>Temps de Trajet Satellitaire :</span>
                          <span className="text-white font-bold">{crimCalculatedTimeMin} Minutes</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {crimStitchSuccess && (
                    <div className="space-y-2 font-mono text-[10px] border-t border-white/5 pt-3.5">
                      <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-purple-300 uppercase font-black text-[8.5px]">Assemblage de Cas (Stitching)</span>
                          <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 text-[8px] font-bold rounded-lg border border-purple-500/30">100% COMPLET</span>
                        </div>
                        <p className="text-gray-200 text-[9.5px] leading-relaxed">
                          La fusion du puzzle (Dossier A à {crimPuzzleA}% et Dossier B à {crimPuzzleB}%) a généré l'aspect global de la menace criminelle. Le profil reconstruit concorde avec l'identité de <strong className="text-[#00f0ff]">{crimSuspectName}</strong>.
                        </p>
                        <p className="text-[9px] text-[#00f0ff] leading-relaxed border-t border-white/5 pt-1.5">
                          <strong>{crimEmergentHabitsTrend}</strong>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* HIGH VOLTAGE GRID LINES DISPLAY */}
              {nexusTab === 'grid' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Zap size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Calcul de Tracé Haute-Tension</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Modélisation de Lignes Électriques
                  </h3>

                  <div className="space-y-3 font-mono text-[10px] text-gray-300">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex justify-between">
                      <span>Longueur Totale du Tracé :</span>
                      <strong className="text-white">{gridLineKM} KM</strong>
                    </div>

                    <div className="p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl space-y-1">
                      <span className="text-yellow-400 uppercase font-black text-[8.5px] block">Coûts d'Infrastructures Évalués :</span>
                      <div className="flex justify-between items-center mt-1.5 text-xs text-white">
                        <span>Budget Prévu :</span>
                        <strong className="text-[#00f0ff] font-extrabold">${gridProjectCost} Millions USD</strong>
                      </div>
                      <p className="text-[9px] text-gray-400 mt-1 leading-normal">
                        Calcul d'évitement des obstacles physiques et du relief ({terrainDifficulty}) optimisé automatiquement par satellite.
                      </p>
                    </div>

                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl space-y-1 text-gray-400">
                      <span className="text-emerald-400 font-bold block text-[8.5px] uppercase">Routage d'Allégement :</span>
                      <p>Taux de réduction des pertes d'inductance en ligne estimée à -18.2% grâce au routage proactif.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* INVENTORY CALCULATOR */}
              {nexusTab === 'inventories' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <FileSpreadsheet size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Évaluation des Inventaires proactifs</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Stocks Précalculés Adaptés aux Crises
                  </h3>

                  <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {inventoryList.map((item, index) => {
                      const percent = Math.min(100, Math.round((item.available / item.required) * 100));
                      return (
                        <div key={index} className="p-2.5 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col gap-1.5 font-mono text-[9px]">
                          <div className="flex justify-between text-gray-300">
                            <span className="font-bold text-white text-[9.5px]">{item.name}</span>
                            <span className="text-xs font-semibold text-indigo-400">{item.available} / {item.required} {item.unit}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${percent >= 100 ? 'bg-emerald-500' : percent > 85 ? 'bg-indigo-400' : 'bg-amber-500'}`} style={{ width: `${percent}%` }} />
                            </div>
                            <span className="text-[8px] text-gray-400 shrink-0 font-bold">{percent}% Rempli</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* POST-TSUNAMI RECONSTRUCTION PLANNER */}
              {nexusTab === 'reconstruction' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Hammer size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Planification de Reconstruction Logique</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Budget & Ressources Humaux / Matériaux
                  </h3>

                  <div className="space-y-2.5 font-mono text-[10px] text-gray-300">
                    <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">Coût Prévu Plan {reconstructionPlanLevel} :</span>
                        <strong className="text-purple-400 font-extrabold">${reconBudgetUSD.toLocaleString()} USD</strong>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Durée d'Achèvement :</span>
                        <strong className="text-white font-bold">{reconTimelineMonths} Mois</strong>
                      </div>
                    </div>

                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-1.5 text-gray-400">
                      <span className="text-white font-bold block text-[8.5px] uppercase">Ressources Humaines Requises :</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {requiredProfessionals?.map((prof, pIndex) => (
                          <span key={pIndex} className="px-2 py-0.5 bg-purple-500/10 text-purple-300 rounded border border-purple-500/20 text-[8px] font-bold uppercase">
                            {prof}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl text-gray-400">
                      <span className="text-gray-500 block text-[8.5px] uppercase font-bold">Infrastructures encore en place :</span>
                      <span className="text-white font-extrabold">{standingHardwareAssetRatio}% des actifs structurels d'origine</span>
                    </div>
                  </div>
                </div>
              )}

              {/* PHYSICAL CONTINGENCY PLANNER OUTPUT */}
              {nexusTab === 'physical_contingency' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <ShieldCheck size={16} />
                    <span className="text-[9px] font-black tracking-widest uppercase">Optimisation Contingences & Handicaps</span>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Diagnostic d'Attribution & Coût d'Effort
                  </h3>

                  <div className="space-y-3 font-mono text-[10px]">
                    <div className="p-3 bg-[#00f0ff]/10 border border-[#00f0ff]/20 rounded-xl space-y-1.5 text-gray-300">
                      <div className="flex justify-between items-center text-[9px] uppercase font-black text-white">
                        <span>Analyse de {targetEmployee} :</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                          employeeStatus === 'Injured' || employeeStatus === 'Emergency'
                            ? 'bg-red-500/20 text-red-400'
                            : employeeStatus === 'Accommodated with Handicap'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {employeeStatus}
                        </span>
                      </div>
                      <p className="text-gray-400 text-[9px] mt-1 leading-relaxed">
                        Contrainte de santé: <strong className="text-white">{employeeFrictionNotes || "Aucune restriction déclarée."}</strong>
                      </p>
                      {employeeStatus !== 'Safe' && employeeStatus !== 'Active Duty' && (
                        <div className="flex justify-between items-center text-[8.5px] text-gray-400 mt-1">
                          <span>Gravité de la condition :</span>
                          <span className="text-red-400 font-bold">{employeeInjurySeverity} / 10 (Sévère)</span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-1.5 text-gray-400">
                      <span className="text-white font-bold block text-[8.5px] uppercase">Rapport de Matériel Défectueux :</span>
                      <div className="flex justify-between text-[9px]">
                        <span>Équipement affecté :</span>
                        <strong className="text-red-400">{failedMaterial}</strong>
                      </div>
                      <div className="flex justify-between text-[9px]">
                        <span>Statut détection :</span>
                        <span className="text-amber-500">{materialFailureState}</span>
                      </div>
                      <div className="flex justify-between text-[9px]">
                        <span>Localisation Géo :</span>
                        <span className="text-white">{materialLocation}</span>
                      </div>
                    </div>

                    {optimizedTaskProposal ? (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-emerald-400 uppercase font-black text-[8.5px]">Proposition d'Attribution Optimale :</span>
                          {humanApprovedPlan ? (
                            <span className="px-1.5 py-0.5 bg-emerald-500/25 text-emerald-400 text-[7.5px] font-black rounded border border-emerald-500/30 uppercase tracking-widest">APPROUVÉ_HUMAIN</span>
                          ) : (
                            <span className="px-1.5 py-0.5 bg-amber-500/25 text-amber-400 text-[7.5px] font-black rounded border border-amber-500/30 uppercase tracking-widest">SANS VERROU HUMAIN</span>
                          )}
                        </div>
                        <p className="text-white font-extrabold text-[9.5px] leading-relaxed">
                          {optimizedTaskProposal.assignedTask}
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-[8px] pt-1.5 border-t border-white/5 text-gray-400">
                          <div>
                            <span>DENSITÉ D'EXÉCUTION :</span>
                            <div className="text-white font-bold">{optimizedTaskProposal.executionDensity}</div>
                          </div>
                          <div>
                            <span>POTENTIEL RENDU :</span>
                            <div className="text-emerald-400 font-extrabold">{optimizedTaskProposal.renderingPotential}</div>
                          </div>
                        </div>
                        <div className="text-[8.5px] text-gray-300 leading-normal bg-black/40 p-2 rounded-xl mt-1.5">
                          <span className="text-[#00f0ff] uppercase text-[7.5px] font-black block mb-0.5">Équipements Égonomiques Recommandés :</span>
                          {optimizedTaskProposal.recommendedGear.join(", ")}
                        </div>
                        <p className="text-[8px] text-gray-400 italic">
                          * {optimizedTaskProposal.vulnerabilityMitigated}
                        </p>
                      </div>
                    ) : (
                      <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl text-center text-gray-500 text-[9px] uppercase tracking-wider">
                        Veuillez cliquer sur <strong className="text-cyan-400">"PROPOSER UN PLAN RAISONNÉ"</strong> pour calculer l'attribution sans friction.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SYSTEM LEVEL STATUS FOOTER */}
              <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl">
                <div className="flex justify-between items-center text-[9px] uppercase font-mono font-black border-b border-white/5 pb-2 mb-2 text-gray-400">
                  <span>Modélisation Intégrée NEXUS</span>
                  <span className="text-[#00f0ff] animate-pulse">SATELLITE SYNCED</span>
                </div>
                <div className="space-y-1 font-mono text-[9.5px]">
                  <div className="flex justify-between text-gray-400">
                    <span>Indice d'Allégement :</span>
                    <span className="text-emerald-400 font-bold">Maximum Actif (+94.2%)</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Ciblage de Personnes :</span>
                    <span className="text-[#00f0ff] font-bold">GPS Constant & Satellite</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT INNER PANEL: PROACTIVE ADAPTABILITY SURVIVAL SCORE CARD */}
            <div className="bg-black/80 p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
              
              <div>
                <span className="text-[8px] font-black uppercase text-gray-500 tracking-wider font-mono">Taux de Réussite & Allégement Actifs</span>
                <h3 className="text-xs font-black text-white uppercase tracking-wider mt-1.5 mb-4 font-sans">
                  Calculs & Probabilités de Survie
                </h3>
                
                {/* Survival rating dial output bar */}
                <div className="space-y-4 font-mono">
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-black mb-1.5">
                      <span className="text-emerald-400 uppercase tracking-widest">
                        {nexusTab === 'criminel' ? "Taux d'Élucidation Globale" : "Score de Survie Optimal"}
                      </span>
                      <span className="text-emerald-400 text-sm font-black">
                        {nexusTab === 'wave_tsunami' 
                         ? `${survivalScore}%` 
                         : nexusTab === 'dispatch' ? '98.4%' 
                         : nexusTab === 'tracking' && matchingStatus === 'FOUND' ? '97.6%'
                         : nexusTab === 'criminel' ? (crimStitchSuccess ? '100%' : crimIsAnachronismDetected ? '99.2%' : '60.0%')
                         : nexusTab === 'physical_contingency' ? (optimizedTaskProposal ? '99.5%' : '82.0%')
                         : '95.2%'}
                      </span>
                    </div>
                    
                    <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: nexusTab === 'wave_tsunami' 
                                   ? `${survivalScore}%` 
                                   : nexusTab === 'dispatch' ? '98.4%' 
                                   : nexusTab === 'tracking' && matchingStatus === 'FOUND' ? '97.6%'
                                   : nexusTab === 'criminel' ? (crimStitchSuccess ? 100 : crimIsAnachronismDetected ? 99.2 : 60)
                                   : nexusTab === 'physical_contingency' ? (optimizedTaskProposal ? 99.5 : 82.0)
                                   : 95.2 }}
                        transition={{ duration: 1 }}
                        className="bg-emerald-500 h-full rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                      />
                    </div>
                  </div>

                  {/* Dynamic escape or correlation status card description */}
                  <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-2xl text-[9px] text-gray-400 leading-normal space-y-1 font-mono">
                    <span className="text-[#00f0ff] uppercase font-black block mb-1">
                      {nexusTab === 'criminel' ? "Synthèse d'Analyse Criminelle NEXUS" : nexusTab === 'physical_contingency' ? "Sécurité L7 & Coût d'Effort Territorial" : "Ciblage Cellulaire & Plan d'Évasion"}
                    </span>
                    {nexusTab === 'wave_tsunami' ? (
                      <span>
                        Si le tracé évacuation 1 est impraticable (Plan Inatteignable) : NEXUS recalcule immédiatement le plan 2 vers le refuge intérieur B-45. Probabilité alternative : <strong className="text-emerald-400">81.4% de survie maximale</strong>.
                      </span>
                    ) : nexusTab === 'dispatch' ? (
                      <span>
                        La trajectoire optimale sans trafic tient compte en temps réel des blocs de débris forestiers et d'embâcles hydrauliques.
                      </span>
                    ) : nexusTab === 'tracking' ? (
                      <span>
                        Envoi continu d'une notification prioritaire aux terminaux mobiles pour assurer un soulagement proactive des structures.
                      </span>
                    ) : nexusTab === 'criminel' ? (
                      <span>
                        {crimStitchSuccess 
                          ? "DOSSIERS SOUDÉS (100%) : Deux enquêtes complémentaires (60% + 40%) ont été assemblées avec succès par NEXUS, permettant de dégager une tendance de comportement récurrente au sein de la population ainsi que l'identité vectorielle globale." 
                          : crimIsAnachronismDetected 
                            ? "ANACRONISME IDENTIFIÉ : L'alibi déclaré contredit manifestement la faisabilité physique de l'itinéraire calculée à la seconde près grâce aux satellites NEXUS."
                            : "EN ATTENTE : Modélisation des déclarations du prévenu croisées avec les faits du témoin d'événement d'intérêt pour identifier d'éventuels anachronismes temporels."
                        }
                      </span>
                    ) : nexusTab === 'physical_contingency' ? (
                      <span>
                        {optimizedTaskProposal 
                          ? `OPTIMISÉ : Attributions physiques de ${targetEmployee} recalculées. L'employé est réaffecté aux contrôles distants (UAV) évitant l'ascension tout en résolvant la panne matérielle de Gaspésie.`
                          : "EN ATTENTE : Lancer le calcul d'optimisation d'attributions physiques."
                        }
                      </span>
                    ) : (
                      <span>
                        Le routage minimisé évite les zones résidentielles denses et réduit de 40% les délais de raccordement réseau.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* TIMELINE DECK METRICS & MAP VISUALIZATION */}
              <div className="p-4 bg-white/[0.01] border border-[#00f0ff]/10 rounded-2xl flex flex-col gap-1.5 text-[10px] font-mono mt-4">
                <div className="flex justify-between items-center text-gray-500">
                  <span>DISPOSITIF DE RECUL SATELLITAIRE:</span>
                  <span className="text-[#00f0ff] font-bold uppercase">CONNECTÉ</span>
                </div>
                <div className="flex justify-between items-center text-gray-500">
                  <span>PLAN DE RECONSTRUCTION:</span>
                  <span className="font-black text-purple-400 uppercase">Option {reconstructionPlanLevel} Active</span>
                </div>
                <div className="flex justify-between items-center text-gray-500">
                  <span>LATENCE INTÉGRÉE :</span>
                  <span className="text-emerald-400 font-bold uppercase">&lt; 1 SECONDE</span>
                </div>
              </div>

            </div>
          </div>

          {/* ACTIVE DISASTER WARNING DETAILS & REALTIME TEXT BROADCASTS */}
          <div className="border-t border-white/5 pt-6 space-y-4">
            
            <AnimatePresence mode="wait">
              {tsunamiTriggered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#00f0ff]/10 border border-[#00f0ff]/20 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex gap-3 items-center">
                    <Signal className="text-[#00f0ff] animate-pulse shrink-0" size={18} />
                    <div className="flex-1 text-[11px] font-black text-[#00f0ff] leading-relaxed uppercase tracking-wider">
                      ALERTE PROACTIVE TSUNAMI SATELLITE: ALERTE TRANSMISE À TOUS LES GROUPES & CELLULAIRES REGISTRÉS EN 1 SECONDE CHRONO !
                    </div>
                  </div>
                  
                  {customInstructions.length > 0 && (
                    <div className="pl-7 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[9.5px] font-mono text-gray-300 border-t border-cyan-500/10 pt-2">
                      {customInstructions.map((ins, iIdx) => (
                        <div key={iIdx} className="bg-black/40 p-2 rounded-xl border border-white/5">
                          {ins}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row gap-3">
              
              {/* TRIGGER CONTEXT BUTTONS FOR DYNAMIC DEMOS */}
              <div className="w-full flex flex-col sm:flex-row gap-3">
                {nexusTab === 'wave_tsunami' ? (
                  <button
                    onClick={handleTriggerTsunamiWarning}
                    className="flex-1 py-4 px-6 bg-[#00f0ff] hover:opacity-90 text-black rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                  >
                    <Power size={15} />
                    Simuler Tsunami 2h 30 & Broadcast Cellular 1s
                  </button>
                ) : nexusTab === 'dispatch' ? (
                  <button
                    onClick={handleOptimizeDispatch}
                    className="flex-1 py-4 px-6 bg-emerald-500 text-black hover:bg-emerald-600 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  >
                    <Truck size={15} />
                    {dispatchedCrews ? "Routage Ré-optimisé en Temps Réel" : "Lancer le Routage Optimal Anti-Traffic"}
                  </button>
                ) : nexusTab === 'tracking' ? (
                  <div className="flex-1 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleCompileIdentityVect}
                      className="flex-1 py-4 px-6 bg-amber-500 text-black hover:bg-amber-600 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                    >
                      <Search size={15} />
                      Compiler Empreinte & Trouver Opportunités
                    </button>
                    {matchingStatus === 'FOUND' && (
                      <button
                        onClick={handleNotifyPatrols}
                        className={`flex-1 py-4 px-6 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer ${notifiedPatrols ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white hover:bg-red-700 shadow-[0_0_20px_rgba(239,68,68,0.4)]'}`}
                      >
                        <Radio size={15} className={notifiedPatrols ? "" : "animate-pulse"} />
                        {notifiedPatrols ? "Voitures de Patrouille Coordonnées" : "Alerter Voitures de Patrouille"}
                      </button>
                    )}
                  </div>
                ) : nexusTab === 'grid' ? (
                  <button
                    onClick={handleCalculateGridCost}
                    className="flex-1 py-4 px-6 bg-yellow-400 text-black hover:bg-yellow-500 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(251,191,36,0.3)]"
                  >
                    <Zap size={15} />
                    Tracer & Calculer Coût Ligne HT
                  </button>
                ) : nexusTab === 'inventories' ? (
                  <button
                    onClick={() => {
                      addSentinelLog(`INVENT_RECALC: Recalcul des inventaires requis.`);
                      loadInventoryData(selectedInventoryScenario);
                    }}
                    className="flex-1 py-4 px-6 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                  >
                    <FileSpreadsheet size={15} />
                    Mettre à Jour Stocks Proactifs
                  </button>
                ) : nexusTab === 'criminel' ? (
                  <div className="flex-1 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleCheckAnachronism}
                      className="flex-1 py-4 px-6 bg-[#00f0ff] text-black hover:opacity-90 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    >
                      <ShieldAlert size={15} />
                      Calculer Anachronisme Spatial
                    </button>
                    <button
                      onClick={handleStitchPuzzleCases}
                      className="flex-1 py-4 px-6 bg-purple-600 text-white hover:bg-purple-700 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                    >
                      <Layers size={15} />
                      Stitch Puzzle 60% + 40%
                    </button>
                  </div>
                ) : (
                  <div className="flex-1 grid grid-cols-3 gap-2">
                    {[1, 2, 3].map(pNum => (
                      <button
                        key={pNum}
                        onClick={() => handleReconstructionPlanChange(pNum as any)}
                        className={`py-3 rounded-full text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer
                          ${reconstructionPlanLevel === pNum 
                            ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
                            : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white'
                          }
                        `}
                      >
                        Plan {pNum} d'Urgence
                      </button>
                    ))}
                  </div>
                )}

                {/* GLOBAL RESET SEQUENCE BUTTON */}
                <button
                  onClick={() => {
                    setTsunamiTriggered(false);
                    setDispatchedCrews(false);
                    setMatchingStatus('IDLE');
                    setNotifiedPatrols(false);
                    setCrimConcordanceTested(false);
                    setCrimIsAnachronismDetected(false);
                    setCrimStitchSuccess(false);
                    addSentinelLog("SYSTEM_RESET: Réinitialisation complète de la mémoire cache spatiale.");
                  }}
                  className="py-4 px-6 bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer hover:border-red-500/40"
                >
                  <XCircle size={15} />
                  Réinitialiser
                </button>
              </div>

            </div>
          </div>

          {/* REALTIME TERMINAL FEEDS */}
          <div className="mt-6 pt-4 border-t border-white/5 flex-none">
            <span className="text-[7.5px] font-black uppercase text-gray-500 tracking-widest block mb-1.5 flex items-center gap-1.5 font-mono">
              <Terminal size={12} className="text-[#00f0ff]" />
              Fils de Logs Spatiaux & Analyse Flot topographique en continu (Modèle NEXUS intégré)
            </span>
            <div className="bg-black/95 p-4 rounded-2xl border border-white/5 h-28 overflow-y-auto text-[10px] font-mono text-[#00f0ff]/90 leading-relaxed scrollbar-thin scrollbar-thumb-white/10 flex flex-col-reverse">
              {sentinelLogs.map((log, index) => (
                <div key={index} className="truncate">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </Holostage>
      </div>

    </div>
  );
}
