import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { orchestrator } from '../lib/orchestrator';
import { 
    Globe, 
    Zap, 
    Clock, 
    Coins, 
    Users, 
    ShieldCheck, 
    Layers, 
    Wrench, 
    Sparkles, 
    ChevronRight, 
    Activity, 
    Cpu, 
    Heart, 
    TrendingUp,
    FileText,
    TrendingDown,
    MapPin,
    AlertOctagon,
    Terminal
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const CommercialForge: React.FC = () => {
    // Sub-tab selection: work_optimizer, citizen_ledger, knowledge_redistributor, public_transparency, civilization_stability, tsunami_cellular, emergency_dispatch, reconstruction_logic, survival_prob, risk_valuation
    const [subTab, setSubTab] = useState<'work_optimizer' | 'citizen_ledger' | 'knowledge_redistributor' | 'public_transparency' | 'civilization_stability' | 'tsunami_cellular' | 'emergency_dispatch' | 'reconstruction_logic' | 'survival_prob' | 'risk_valuation'>('risk_valuation');

    // --- SYSTEM STATE & TELEMETRY SUBSCRIPTION ---
    const [systemState, setSystemState] = useState<any>({
        status: 'SANDBOX',
        tripleLock: false,
        token: null,
        isWebConnected: true,
        isGodMode: false,
        gpuMetrics: { tflops: 24.2, throughput: 142.8, stability: 0.9999 },
        activeLogics: ['Causal', 'Formal'],
        modalStates: ['Text', 'Code', 'Visual']
    });

    useEffect(() => {
        const unsubState = orchestrator.subscribeState(setSystemState);
        return () => unsubState();
    }, []);

    // --- RISK & VALUATION STATE VIEWS ---
    const [selectedSectorNode, setSelectedSectorNode] = useState<string>('ENERGY');
    const [scenariosOptimizationLevel, setScenariosOptimizationLevel] = useState<'nominal' | 'sovereign' | 'god'>('nominal');
    const [corporateMultiplier, setCorporateMultiplier] = useState<number>(1.2);
    
    // --- PUBLIC LEDGER & PROACTIVE HEALTH STATES ---
    const [deathsCount, setDeathsCount] = useState<number>(42350);
    const [birthsCount, setBirthsCount] = useState<number>(38200);
    const [fluCasesCount, setFluCasesCount] = useState<number>(85400);
    const [syrupSoldLastYear, setSyrupSoldLastYear] = useState<number>(112400);
    
    const [isCalculatingLedger, setIsCalculatingLedger] = useState<boolean>(false);
    const [calculatedLedgerData, setCalculatedLedgerData] = useState<any | null>(null);
    
    // Calculate Ledger and proactive allocation
    const runLedgerCalculation = () => {
        setIsCalculatingLedger(true);
        // Calculate dynamic adjusted stats free of standard governmental over-spending
        // Someone deceased this year won't consume syrup next year.
        // A newborn (bb né) does not consume adult syrup and is tracked accurately as 0, avoiding budget inflation.
        const standardGovAllocation = Math.round(fluCasesCount * 1.54); // standard public safety overcharge
        const nexusProactiveAllocation = Math.round(
            Math.max(0, (fluCasesCount - (deathsCount * 0.12)) * 1.02)
        ); // precise matching, newborn baby is 0 in adult syrup statistics
        
        const standardGovCostCents = standardGovAllocation * 450; // standard mock values
        const nexusProactiveCostCents = nexusProactiveAllocation * 450;
        const savedCentsCollected = Math.max(0, standardGovCostCents - nexusProactiveCostCents);

        setCalculatedLedgerData({
            standardGovAllocation,
            nexusProactiveAllocation,
            savedCentsCollected,
            savedDollars: (savedCentsCollected / 100).toFixed(2),
            allocatedSyrupLiters: Math.round(nexusProactiveAllocation * 0.25),
            citizenCentTracking: [
                { sector: "Santé Proactive (Anti-Gaspillage)", cents: 45, detail: "Stockage prédictif ajusté au décès près (-" + deathsCount + " personnes)" },
                { sector: "Nouveau-Nés (Bébés)", cents: 0, detail: "Zéro allocation de sirops adultes (" + birthsCount + " bébés suivis)" },
                { sector: "Énergies & Flux Terrestres", cents: 35, detail: "Redistribution directe sans entremise de profit" },
                { sector: "Trésorerie / Redistribution Directe", cents: 20, detail: "Savoir autonome et résilience environnementale" }
            ]
        });
        setIsCalculatingLedger(false);
    };

    useEffect(() => {
        runLedgerCalculation();
    }, [deathsCount, birthsCount, fluCasesCount, syrupSoldLastYear]);

    // --- WORK OPTIMIZER STATES ---
    const [selectedLocation, setSelectedLocation] = useState<string>('Centrale Hydroélectrique de la Manicouagan');
    const [workerRole, setWorkerRole] = useState<string>('Technicien de Ligne Haute Tension');
    const [presenceReason, setPresenceReason] = useState<string>('Avarie de couplage par surtension atmosphérique');
    const [compiledModule, setCompiledModule] = useState<string>('MANIC-GRID-COUPLING-V7');
    const [obstacleEncountered, setObstacleEncountered] = useState<string>('Gel au sol extrême et pertes de conductivité thermique');
    const [availableMeans, setAvailableMeans] = useState<string>('1 Chariot d’isolation thermique, 50m de câble blindé ré-allouable');
    
    const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
    const [optimizedPlan, setOptimizedPlan] = useState<any | null>(null);

    // --- CITIZEN LEDGER STATES ---
    const [peppersConsumed, setPeppersConsumed] = useState<number>(14250210.8); // peppers weight
    const [totalTransactions, setTotalTransactions] = useState<number>(45812952);
    const [activeEnergyDistributed, setActiveEnergyDistributed] = useState<number>(8529410.5);

    // Simulated real-time consumption escalation
    useEffect(() => {
        const interval = setInterval(() => {
            setPeppersConsumed(prev => prev + parseFloat((Math.random() * 0.8).toFixed(3)));
            setTotalTransactions(prev => prev + Math.floor(Math.random() * 6) + 1);
            setActiveEnergyDistributed(prev => prev + parseFloat((Math.random() * 12.5).toFixed(2)));
        }, 600);
        return () => clearInterval(interval);
    }, []);

    // Static/Dynamic series for Recharts showing macro distribution of resources
    const distributionHistoryData = [
        { time: '08:00', besoin: 4500, redistribution: 4500, surplus: 450 },
        { time: '10:00', besoin: 6200, redistribution: 6200, surplus: 910 },
        { time: '12:00', besoin: 8500, redistribution: 8500, surplus: 1210 },
        { time: '14:00', besoin: 7100, redistribution: 7100, surplus: 1450 },
        { time: '16:00', besoin: 9800, redistribution: 9800, surplus: 1910 },
        { time: '18:00', besoin: 11000, redistribution: 11000, surplus: 2310 },
        { time: '20:00', besoin: 7500, redistribution: 7500, surplus: 1950 },
    ];

    // --- KNOWLEDGE REDISTRIBUTOR STATES ---
    const [gravityLevel, setGravityLevel] = useState<'FAIBLE' | 'MODERE' | 'CRITIQUE' | 'URGENCE_VITAL'>('CRITIQUE');
    const [citizenSituation, setCitizenSituation] = useState<string>('Coupure thermique totale avec sentiment d’anxiété élevé sous blizzard arctique');
    const [proximityMeans, setProximityMeans] = useState<string>('Un radiateur de secours éteint, 2 batteries de voiture déchargées, un briquet piezo');
    const [redistributedKnowledge, setRedistributedKnowledge] = useState<any | null>(null);
    const [isGeneratingKnowledge, setIsGeneratingKnowledge] = useState<boolean>(false);

    // --- TSUNAMI & SMS SIMULATION STATES ---
    const [tsunamiTriggered, setTsunamiTriggered] = useState<boolean>(false);
    const [tsunamiCountdown, setTsunamiCountdown] = useState<number>(9000); // 2h 30m in seconds
    const [waveHeight, setWaveHeight] = useState<number>(24.5); // meters
    const [waveIntrusionDist, setWaveIntrusionDist] = useState<number>(1500); // meters
    const [selectedCellCitizenLoc, setSelectedCellCitizenLoc] = useState<string>("Sainte-Luce Basse-Plage - Face au fleuve");
    const [targetGroupType, setTargetGroupType] = useState<'individu' | 'groupe'>('groupe');
    const [isSendingSms, setIsSendingSms] = useState<boolean>(false);
    const [smsBroadcastedLog, setSmsBroadcastedLog] = useState<string | null>(null);

    // Tsunami countdown effect
    useEffect(() => {
        let interval: any;
        if (tsunamiTriggered && tsunamiCountdown > 0) {
            interval = setInterval(() => {
                setTsunamiCountdown(prev => Math.max(0, prev - 1));
            }, 1000);
        } else if (!tsunamiTriggered) {
            setTsunamiCountdown(9000);
        }
        return () => clearInterval(interval);
    }, [tsunamiTriggered, tsunamiCountdown]);

    const formatCountdown = (totalSeconds: number) => {
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        return `${hrs.toString().padStart(2, '0')}h ${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
    };

    // --- EMERGENCY DISPATCH STATES ---
    const [emergencyLoc, setEmergencyLoc] = useState<string>("Rimouski Basse-Ville - Route 132 obstruée");
    const [disasterSeverity, setDisasterSeverity] = useState<'MODERE' | 'SEVERE' | 'CATASTROPHIQUE'>('SEVERE');
    const [isDispatching, setIsDispatching] = useState<boolean>(false);
    const [dispatcherLog, setDispatcherLog] = useState<any | null>(null);

    const runAmbulanceEmergencyDispatch = () => {
        setIsDispatching(true);
        setTimeout(() => {
            setDispatcherLog({
                ambulanceId: "AMBU-PRO-71",
                nearestDepot: "Caserne Rimouski-Est (Proximité: 3.4 km)",
                firefightersAvailable: 14,
                estimatedArrivalMinutes: 4.8,
                bypassRouteUsed: "Route Intérieure 132-Bypass (évite 100% du trafic lourd)",
                costSovereignSavings: "0.00$ (Financé par la redistribution passive sans intermédiaire)",
                activeTraumaProfile: "Traumatisme d'hypothermie & impact de débris légers",
                telemetryFeed: [
                    "Alerte captée 1 seconde post-choc par sismographes marins de fond.",
                    "Analyse de congestion routière en temps réel en cours...",
                    "Obstruction détectée sur la côte principale.",
                    "Calcul d'itinéraire optimal : Contournement via voie ferroviaire désaffectée sécurisée.",
                    "Signalement SMS d'état d'urgence poussé à l'équipe médicale."
                ]
            });
            setIsDispatching(false);
        }, 1100);
    };

    // --- RECONSTRUCTION LOGIC PLANNER STATES ---
    const [damagedSector, setDamagedSector] = useState<string>("Lignes Haute Tension Hydro-Manic");
    const [reconstructionPlanId, setReconstructionPlanId] = useState<1 | 2 | 3>(1);

    const getReconstructionPlanDetails = (plan: 1 | 2 | 3, sector: string) => {
        switch (plan) {
            case 1:
                return {
                    title: "PLAN 1: Colmatage de Secours Souverain (Urgence Immédiate)",
                    duration: "48 Heures",
                    workers: "15 Techniciens Terrain & Volontaires",
                    materials: "Câbles de rechange blindés, générateurs micro-grid temporaires",
                    fundingApplied: "Ralloué de l'optimisation budgétaire (Sans coûts fiscaux additionnels)",
                    guaranteeState: "Résilience d'urgence locale - Temporaire 15 jours"
                };
            case 2:
                return {
                    title: "PLAN 2: Restructuration Durable Métallurgique (Standard Renforcé)",
                    duration: "14 Jours",
                    workers: "45 Spécialistes Industriels & Analystes",
                    materials: "Pylônes à raboutage auto-sécurisant, alliage d'acier post-gel",
                    fundingApplied: "Trésorerie de redistribution pure anti-gaspillage",
                    guaranteeState: "Solidité décennale de structure"
                };
            case 3:
                return {
                    title: "PLAN 3: Écosystème Décentralisé Fortifié (Résilience Mutuelle)",
                    duration: "45 Jours",
                    workers: "120 Ingénieurs de Recherche, Opérateurs Robotiques",
                    materials: "Boucliers magnétiques anti-corrosion, liaisons souterraines renforcées, supervision post-quantique permanente",
                    fundingApplied: "Fonds accumulés de sauvegarde suprême",
                    guaranteeState: "Indestructibilité théorique face aux risques atmosphériques extrêmes"
                };
        }
    };

    // --- INDIVIDUAL VS GROUP SURVIVAL ODDS ---
    const [citizenTypeSelection, setCitizenTypeSelection] = useState<'individu' | 'groupe'>('groupe');
    const [survivalGroupSize, setSurvivalGroupSize] = useState<number>(12);
    const [distanceToShelterKm, setDistanceToShelterKm] = useState<number>(2.4);
    const [proximityShieldAssets, setProximityShieldAssets] = useState<string>("1 Radio d'urgence, 1 couverture thermique, piles pleines");
    const [survivalOddsResult, setSurvivalOddsResult] = useState<any | null>(null);
    const [isCalculatingOdds, setIsCalculatingOdds] = useState<boolean>(false);

    const calculateSurvivalOdds = () => {
        setIsCalculatingOdds(true);
        setTimeout(() => {
            const countScore = citizenTypeSelection === 'groupe' ? 12 : -5;
            const assetStrength = proximityShieldAssets.length > 20 ? 15 : 5;
            const distPen = Math.max(0, 30 - (distanceToShelterKm * 8));
            const computedOdds = Math.min(100, Math.max(5, Math.round(50 + countScore + assetStrength + distPen)));

            setSurvivalOddsResult({
                pct: computedOdds,
                closestShelterName: "Abri Autonome Manic-Alpha (Altitude 240m)",
                routeDirections: citizenTypeSelection === 'groupe' 
                    ? `FORMATION GROUPE (${survivalGroupSize} personnes) : Évacuer en colonne de marche couplée. Suivre l'axe Nord-Ouest en évitant les ponts de plaine.`
                    : "INDIVIDU ISOLÉ : Repérer immédiatement le point d'observation local ou chercher un confinement vertical immédiat. Ne pas marcher seul vers un point éloigné si la tempête frappe.",
                proactiveSteps: [
                    `Vérifier l'activation du signal balise sur les téléphones à proximité.`,
                    `Exploiter vos moyens de secours : [${proximityShieldAssets}].`,
                    `${citizenTypeSelection === 'groupe' ? 'Maintenez un intervalle de 1.5m entre chaque membre pour contrer la dissipation thermique.' : 'Construisez un micro-climat étanche pour préserver la chaleur.'}`
                ]
            });
            setIsCalculatingOdds(false);
        }, 900);
    };

    // --- OMNI-ADAPTATIVE CIVILIZATION STABILITY & DEVIATION STATES ---
    const [bureaucracyWeight, setBureaucracyWeight] = useState<number>(68); // % of budget overhead lost in paper/redundancies
    const [asymmetryIndex, setAsymmetryIndex] = useState<number>(75); // % of information obscured by state/corporate sector
    const [citizenAdaptability, setCitizenAdaptability] = useState<number>(42); // % of local population equipped for physical resilience
    const [resourceLossRatio, setResourceLossRatio] = useState<number>(34); // % of actual energy generated lost in transport/middlemen
    
    // Dynamic calculation of Civilization Drift
    const driftIndex = Math.min(100, Math.max(0, Math.round(
        (bureaucracyWeight * 0.35) + (asymmetryIndex * 0.35) + (resourceLossRatio * 0.30) - (citizenAdaptability * 0.20)
    )));
    
    const wastedResourceEstPrct = Math.round((bureaucracyWeight * 0.4) + (resourceLossRatio * 0.6));
    
    const potentialRealDevRating = Math.max(0, 100 - driftIndex);
    
    // Auto-Responder selection & response database
    const [selectedQuestionId, setSelectedQuestionId] = useState<string>('q1');
    const automaticQueries = [
        {
            id: 'q1',
            question: "Quel est l'impact réel de l'asymétrie d'information sur la croissance ?",
            sub: "Thermodynamique Sociale",
            nexusAnswer: "NEXUS a calculé que masquer l'état réel des stocks physiques (blé, métaux, énergie) engendre 38% de paniques spéculatives artificielles. En rendant le ledger universel, on élimine 100% de la volatilité de prix fictive sur les produits essentiels.",
            impactRating: "-38% de gaspillage structurel de panique",
            governanceStatus: "Optimisation de Flux pure"
        },
        {
            id: 'q2',
            question: "Combien d'énergie est réellement perdue par la division d'intérêts financiers concurrents ?",
            sub: "Analyse de Rendement d'Équipement",
            nexusAnswer: "Les réseaux d'infrastructure redondants (lignes électriques privées parallèles, pipelines concurrents) fonctionnent à 42% de leur efficience thermodynamique. Une saine mutualisation physique NEXUS élève le rendement global immédiat à 84%.",
            impactRating: "+42% d'énergie instantanément libérée",
            governanceStatus: "Allocation Physique Optimale"
        },
        {
            id: 'q3',
            question: "Pourquoi les prévisions budgétaires publiques s'écartent-elles de 15% chaque année ?",
            sub: "Modélisation Rétroactive Élective",
            nexusAnswer: "Les administrations utilisent des amortissements basés sur l'inflation spéculative et non sur l'usure réelle ou les bilans démographiques réels. En ajustant le stock au nombre d'habitants vivants réels à la minute (retrait automatique des décédés, neutralisation des bébés), les prévisions atteignent 99.85% de précision mathématique.",
            impactRating: "Écart réduit à 0.15% des budgets terrestres",
            governanceStatus: "Calcul de Trésorerie Authentique"
        },
        {
            id: 'q4',
            question: "Peut-on mesurer si une population est en train de dériver vers une vulnérabilité matérielle accrue ?",
            sub: "Indice de Dérive des Civilisations",
            nexusAnswer: "Oui. Dès que la dépendance aux intermédiaires dépasse 80% et la capacitation technique individuelle descend sous 15%, le peuple perd sa résilience intrinsèque. NEXUS réinjecte passivement du savoir pratique direct (Redistributeur de Savoirs) pour maintenir un bouclier d'auto-préservation de secours.",
            impactRating: "Équilibre et résilience permanente du citoyen",
            governanceStatus: "Garantie Autonome Planétaire"
        }
    ];

    const currentDocQuery = automaticQueries.find(q => q.id === selectedQuestionId) || automaticQueries[0];

    // Functions to trigger optimized planning based on user description of means
    const handleWorkOptimization = () => {
        setIsOptimizing(true);
        setTimeout(() => {
            // Re-stitch dynamic plan adjusted by physical resources and global metrics
            setOptimizedPlan({
                globalStatsAvgHours: 6.5,
                nexusOptimizedHours: 2.2,
                economyPercent: 66,
                restitchedSteps: [
                    `Délestage direct du module compilé [${compiledModule}] vers les lignes d'interconnexion régionales de rechange.`,
                    `Contournement de l’obstacle [${obstacleEncountered}] en exploitant immédiatement les moyens : [${availableMeans}].`,
                    `Re-symphonisation de l'énergie thermique résiduelle pour minimiser de 4.3 heures l’exposition humaine directe au froid extrême.`,
                    `Prise en charge par relais robotisé pour la fermeture sécurisée du disjoncteur différentiel.`
                ]
            });
            setIsOptimizing(false);
        }, 1200);
    };

    // Redistribution simulation
    const handleKnowledgeRedistribution = () => {
        setIsGeneratingKnowledge(true);
        setTimeout(() => {
            setRedistributedKnowledge({
                knowledgeSnippet: `CONDUITE DE SURVIE PHYSIQUE IMMÉDIATE (NIVEAU: ${gravityLevel})`,
                steps: [
                    "Isoler un volume d’air minimal et calfeutrer les ouvertures avec les débris inertes.",
                    `Exploiter le briquet piezo pour créer un arc sur la décharge lente des batteries raccordées en série courte, déclenchant une résonance inductive de secours.`,
                    "Redistribution d’énergie : Le relais NEXUS local augmente la puissance du signal micro-ondes de communication pour induire un champ magnétique de réchauffement limité dans un périmètre de 3 mètres.",
                    "Stabilité émotionnelle : Respiration guidée en cycle de 5 secondes. Les équipes proactives locales avec motoneiges électriques de secours ont été routées vers vos coordonnées physiques exactes."
                ],
                deliveryTimeMs: 12
            });
            setIsGeneratingKnowledge(false);
        }, 1000);
    };

    return (
        <div id="planetary-matrix-root" className="flex flex-col h-full bg-[#050505] border border-white/5 rounded-2xl p-6 overflow-hidden relative group">
            {/* Subtle glow background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#10b981]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            
            {/* Header section with sovereign non-commercial identity */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 border-b border-white/5 pb-4 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                        <Globe className="text-emerald-400 animate-spin-slow" size={20} />
                    </div>
                    <div>
                        <h3 className="text-xs font-black tracking-[0.3em] text-[#00f0ff] uppercase">Planetary_Resource_Substrate</h3>
                        <div className="text-[8.5px] text-gray-500 tracking-widest font-mono mt-0.5 uppercase">
                            NEXUS S01 • LE BIEN COMMUN PLANÉTAIRE & NATIONAL NON-COMMERCIAL
                        </div>
                    </div>
                </div>

                {/* SubTab navigation - Structured categorisation */}
                <div className="flex flex-col gap-2 w-full lg:w-auto mt-2 lg:mt-0">
                    {/* S01 Passive services tier */}
                    <div className="flex flex-wrap gap-1.5 p-1 bg-white/[0.01] rounded-xl border border-white/5 items-center">
                        <span className="text-[7.5px] font-mono tracking-widest text-emerald-400 uppercase mr-1 px-1.5 py-0.5 bg-emerald-500/10 rounded">S01 FLUX</span>
                        {[
                            { id: 'work_optimizer', label: 'Travail', icon: Clock },
                            { id: 'citizen_ledger', label: 'Consommation & Flux', icon: Coins },
                            { id: 'public_transparency', label: 'Trésorerie', icon: FileText },
                            { id: 'knowledge_redistributor', label: 'Savoirs', icon: Sparkles },
                            { id: 'civilization_stability', label: 'Omni-Dérive', icon: Globe },
                        ].map(tab => {
                            const TabIcon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setSubTab(tab.id as any)}
                                    className={`px-3 py-1.5 rounded-lg text-[8.5px] font-black tracking-wider uppercase transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer
                                        ${subTab === tab.id 
                                            ? 'bg-emerald-500 text-black shadow-[0_0_10px_rgba(16,185,129,0.3)]' 
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }
                                    `}
                                >
                                    <TabIcon size={11} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* S02 Active Emergency & Survival services tier */}
                    <div className="flex flex-wrap gap-1.5 p-1 bg-white/[0.01] rounded-xl border border-white/5 items-center">
                        <span className="text-[7.5px] font-mono tracking-widest text-[#00f0ff] uppercase mr-1 px-1.5 py-0.5 bg-[#00f0ff]/10 rounded">S02 URGENCE</span>
                        {[
                            { id: 'tsunami_cellular', label: 'Alerte Tsunami & SMS', icon: AlertOctagon },
                            { id: 'emergency_dispatch', label: 'Secours & Routage', icon: MapPin },
                            { id: 'reconstruction_logic', label: 'Reconstruction 1-2-3', icon: Layers },
                            { id: 'survival_prob', label: 'Calcul Survie', icon: Users },
                        ].map(tab => {
                            const TabIcon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setSubTab(tab.id as any)}
                                    className={`px-3 py-1.5 rounded-lg text-[8.5px] font-black tracking-wider uppercase transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer
                                        ${subTab === tab.id 
                                            ? 'bg-[#00f0ff] text-black shadow-[0_0_10px_rgba(0,240,255,0.3)]' 
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }
                                    `}
                                >
                                    <TabIcon size={11} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* S03 Valuation & Scalability Strategy Tier */}
                    <div className="flex flex-wrap gap-1.5 p-1 bg-white/[0.01] rounded-xl border border-white/5 items-center w-full lg:w-auto">
                        <span className="text-[7.5px] font-mono tracking-widest text-[#f59e0b] uppercase mr-1 px-1.5 py-0.5 bg-[#f59e0b]/10 rounded">S03 MARCHÉS & RISQUES</span>
                        {[
                            { id: 'risk_valuation', label: 'Spéculation & Risques (TIM ASH IP)', icon: Activity },
                        ].map(tab => {
                            const TabIcon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setSubTab(tab.id as any)}
                                    className={`px-3 py-1.5 rounded-lg text-[8.5px] font-black tracking-wider uppercase transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer
                                        ${subTab === tab.id 
                                            ? 'bg-amber-500 text-black shadow-[0_0_10px_rgba(245,158,11,0.3)]' 
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }
                                    `}
                                >
                                    <TabIcon size={11} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Core Motto Callout - Direct representation of citizen-centric transparency */}
            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl mb-4 font-mono text-[9px] text-gray-400 flex items-start gap-3">
                <ShieldCheck className="text-[#00f0ff] shrink-0 mt-0.5" size={14} />
                <p className="leading-relaxed">
                    <strong className="text-white">AXIOME NEXUS S01 :</strong> NEXUS ne dépense pas, ne profite pas, ne loue pas et ne vend rien. Il transige uniquement l'énergie, les ressources réelles et le savoir sociétal pour redistribuer instantanément la bonne connaissance physique à celui qui dispose des moyens d'action les plus adaptés sur le terrain.
                </p>
            </div>

            {/* Dynamic Content Panel */}
            <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10 pr-1">
                <AnimatePresence mode="wait">
                    {subTab === 'work_optimizer' && (
                        <motion.div 
                            key="work_optimizer"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                        >
                            {/* Left Input form for worker telemetry and obstacle compilation */}
                            <div className="lg:col-span-7 bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Clock className="text-emerald-400 animate-pulse" size={13} />
                                        Modélisation de l'Activité & Calibration de Temps de Travail
                                    </span>
                                    <span className="text-[8px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">PROACTIVE</span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Lieu d'Intervention National</label>
                                        <input 
                                            type="text" 
                                            value={selectedLocation} 
                                            onChange={e => setSelectedLocation(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white focus:border-[#00f0ff] outline-none"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Rôle & Compétence du Travailleur</label>
                                        <input 
                                            type="text" 
                                            value={workerRole} 
                                            onChange={e => setWorkerRole(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white focus:border-[#00f0ff] outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Pourquoi est-il affecté là-bas ? (Raison du Déplacement)</label>
                                    <textarea 
                                        rows={2}
                                        value={presenceReason} 
                                        onChange={e => setPresenceReason(e.target.value)} 
                                        className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white focus:border-[#00f0ff] outline-none resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Module Intel / Code Compilé</label>
                                        <input 
                                            type="text" 
                                            value={compiledModule} 
                                            onChange={e => setCompiledModule(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] font-mono text-white focus:border-[#00f0ff] outline-none"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Problème Bloquant Concret Heurté</label>
                                        <input 
                                            type="text" 
                                            value={obstacleEncountered} 
                                            onChange={e => setObstacleEncountered(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] font-mono text-white focus:border-red-400/40 outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[7.5px] font-black text-amber-400 uppercase tracking-widest flex items-center gap-1">
                                        <Wrench size={10} /> Description des Moyens Physiques Immédiatement à Disposition
                                    </label>
                                    <input 
                                        type="text" 
                                        value={availableMeans} 
                                        onChange={e => setAvailableMeans(e.target.value)} 
                                        placeholder="Décrivez les outils, batteries ou véhicules disponibles..."
                                        className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white focus:border-emerald-400 outline-none"
                                    />
                                </div>

                                <button 
                                    onClick={handleWorkOptimization}
                                    disabled={isOptimizing}
                                    className="w-full py-3 bg-[#00f0ff] text-black hover:opacity-90 disabled:opacity-50 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(0,240,255,0.25)] flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    {isOptimizing ? "Optimisation en cours..." : "Soumettre aux Statistiques Globales & Adapter Plan de Travail"}
                                </button>
                            </div>

                            {/* Right results display showing time optimization comparative analysis */}
                            <div className="lg:col-span-5 bg-gradient-to-br from-purple-500/[0.04] to-[#00f0ff]/[0.01] border border-white/5 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                                {optimizedPlan ? (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[8px] font-black px-2.5 py-1 bg-purple-500/15 border border-purple-500/30 text-purple-400 rounded uppercase tracking-wider">Plan d’Action Réassemblé</span>
                                            <span className="text-[11px] font-mono text-emerald-400 font-extrabold flex items-center gap-1">
                                                <Zap size={12} /> {optimizedPlan.economyPercent}% D’EFFICACITÉ
                                            </span>
                                        </div>

                                        <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                                            Allocation Proactive de Temps :
                                        </h4>

                                        <div className="grid grid-cols-2 gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
                                            <div>
                                                <span className="text-[7px] text-gray-500 uppercase tracking-wider block">Temps Général Historique</span>
                                                <strong className="text-sm font-mono text-gray-400">{optimizedPlan.globalStatsAvgHours} Heures</strong>
                                            </div>
                                            <div>
                                                <span className="text-[7px] text-[#00f0ff] uppercase tracking-wider block">NEXUS Re-calculé</span>
                                                <strong className="text-sm font-mono text-emerald-400">{optimizedPlan.nexusOptimizedHours} Heures</strong>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 border-t border-white/5 pt-3">
                                            <span className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest block mb-1">
                                                Protocole de Résolution Ré-adapté :
                                            </span>
                                            {optimizedPlan.restitchedSteps.map((step: string, i: number) => (
                                                <div key={i} className="flex gap-2 text-[9px] font-mono leading-relaxed text-gray-300">
                                                    <span className="text-emerald-500 font-black shrink-0">{i+1}.</span>
                                                    <span>{step}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                                        <Clock className="text-gray-600 animate-pulse" size={40} />
                                        <div className="space-y-1">
                                            <h5 className="text-[10px] font-black text-white uppercase tracking-widest">En attente de couplage</h5>
                                            <p className="text-[9px] text-gray-500 max-w-xs leading-relaxed">
                                                NEXUS compile le temps global des travailleurs, identifie les goulots physiques et re-rédige un itinéraire optimisé adapté à vos outils de proximité historiques.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="mt-4 p-3 bg-white/[0.01] border border-white/5 rounded-xl font-mono text-[8px] text-gray-500 leading-normal">
                                    <strong>Calcul statistique passif :</strong> NEXUS sait à l’avance l’effort de chaque tâche pour chaque cent d’énergie consommée, sans profilage personnel ni revente mercantiles.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'citizen_ledger' && (
                        <motion.div 
                            key="citizen_ledger"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            {/* Live counter cards representing citizen expenses (peppers, cents, global distribution) */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col justify-between h-28 relative overflow-hidden group hover:border-[#00f0ff]/20 transition-all">
                                    <div className="flex justify-between items-start">
                                        <span className="text-[8px] font-black text-[#00f0ff] uppercase tracking-widest">Consommation de Poivrons (Planétaire)</span>
                                        <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[6.5px] font-bold rounded">Poids/An</span>
                                    </div>
                                    <div>
                                        <div className="text-base font-mono font-black text-emerald-400 tracking-tight">
                                            {peppersConsumed.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} KG
                                        </div>
                                        <span className="text-[7.5px] font-mono text-gray-600 uppercase tracking-wider block mt-1">
                                            Mise à jour à la milliseconde des tonnes de denrées suivies par an
                                        </span>
                                    </div>
                                </div>

                                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col justify-between h-28 relative overflow-hidden group hover:border-purple-500/20 transition-all">
                                    <div className="flex justify-between items-start">
                                        <span className="text-[8px] font-black text-purple-400 uppercase tracking-widest">Transactions Énergétiques Transigées</span>
                                        <span className="px-1.5 py-0.5 bg-purple-500/10 text-purple-400 text-[6.5px] font-bold rounded">Flux Cents</span>
                                    </div>
                                    <div>
                                        <div className="text-base font-mono font-black text-purple-400 tracking-tight">
                                            {totalTransactions.toLocaleString()} CENTS
                                        </div>
                                        <span className="text-[7.5px] font-mono text-gray-600 uppercase tracking-wider block mt-1">
                                            Identifie le montant précis dépensé collectivement par personne
                                        </span>
                                    </div>
                                </div>

                                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col justify-between h-28 relative overflow-hidden group hover:border-amber-500/20 transition-all">
                                    <div className="flex justify-between items-start">
                                        <span className="text-[8px] font-black text-amber-400 uppercase tracking-widest">Énergie / Savoir Redistribué Actif</span>
                                        <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-500 text-[6.5px] font-bold rounded">Surplus Réinjecté</span>
                                    </div>
                                    <div>
                                        <div className="text-base font-mono font-black text-amber-400 tracking-tight">
                                            {activeEnergyDistributed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MW/h
                                        </div>
                                        <span className="text-[7.5px] font-mono text-gray-600 uppercase tracking-wider block mt-1">
                                            Redistribution active selon les urgences physiques détectées
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Massive High-DPI Recharts matrix visualization */}
                            <div className="bg-black/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h4 className="text-[10px] font-black text-white uppercase tracking-widest">
                                            Visualisation des Échanges d'Énergie & de Redistribution Temporelle
                                        </h4>
                                        <p className="text-[8px] text-gray-500 font-mono mt-1">NEXUS COOPÉRATIVE SOCIO-PHYSIQUE TEMPS RÉEL (ACCUMULATION : 0.00%)</p>
                                    </div>
                                    <div className="flex gap-4 font-mono text-[8px] text-gray-400">
                                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#00f0ff]"></span> Besoin Réel</span>
                                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> Redistribution</span>
                                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400"></span> Surplus Réinjecté</span>
                                    </div>
                                </div>

                                <div className="h-56">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={distributionHistoryData}>
                                            <defs>
                                                <linearGradient id="colorBesoin" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.2}/>
                                                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                                                </linearGradient>
                                                <linearGradient id="colorRedist" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                                            <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" fontSize={8} />
                                            <YAxis stroke="rgba(255,255,255,0.2)" fontSize={8} />
                                            <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: 'rgba(255,255,255,0.1)', fontSize: 9, fontFamily: 'monospace' }} />
                                            <Area type="monotone" dataKey="besoin" stroke="#00f0ff" strokeWidth={1} fillOpacity={1} fill="url(#colorBesoin)" />
                                            <Area type="monotone" dataKey="redistribution" stroke="#10b981" strokeWidth={1} fillOpacity={1} fill="url(#colorRedist)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'knowledge_redistributor' && (
                        <motion.div 
                            key="knowledge_redistributor"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                        >
                            {/* Input description for personal need and emergency local resources */}
                            <div className="lg:col-span-6 bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-b border-white/5 pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Sparkles className="text-amber-400 rotate-12" size={13} />
                                        Demande d'Instruction Physique Réactionnelle
                                    </span>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Niveau de Sévérité / Gravité Globale :</label>
                                    <div className="grid grid-cols-4 gap-1.5">
                                        {(['FAIBLE', 'MODERE', 'CRITIQUE', 'URGENCE_VITAL'] as const).map(lev => (
                                            <button
                                                key={lev}
                                                onClick={() => setGravityLevel(lev)}
                                                className={`py-1.5 rounded-lg border text-[7.5px] font-black tracking-tighter uppercase transition-all cursor-pointer
                                                    ${gravityLevel === lev 
                                                        ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                                                        : 'bg-white/[0.01] border-white/5 text-gray-500 hover:text-white'
                                                    }
                                                `}
                                            >
                                                {lev.replace('_', ' ')}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[7.5px] font-black text-gray-400 uppercase tracking-widest">Description Intel du Sentiment / Situation de Crise</label>
                                    <textarea 
                                        rows={3}
                                        value={citizenSituation} 
                                        onChange={e => setCitizenSituation(e.target.value)} 
                                        className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white focus:border-red-400/40 outline-none resize-none"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[7.5px] font-black text-[#00f0ff] uppercase tracking-widest">Descriptif des objets physiques immédiats en votre possession</label>
                                    <input 
                                        type="text" 
                                        value={proximityMeans} 
                                        onChange={e => setProximityMeans(e.target.value)} 
                                        className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white focus:border-emerald-400 outline-none"
                                    />
                                </div>

                                <button 
                                    onClick={handleKnowledgeRedistribution}
                                    disabled={isGeneratingKnowledge}
                                    className="w-full py-3 bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    {isGeneratingKnowledge ? "Calcul en cours..." : "Transiger Énergie & Distribuer le Savoir Vital localement"}
                                </button>
                            </div>

                            {/* Bespoken roadmap return block based on local material assets */}
                            <div className="lg:col-span-6 bg-white/[0.01] border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                                {redistributedKnowledge ? (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-[8px] font-black uppercase font-mono tracking-wider text-[#00f0ff]">
                                            <span>Savoir Adapté Distribué</span>
                                            <span className="text-emerald-400">LIVRÉ EN {redistributedKnowledge.deliveryTimeMs} MS</span>
                                        </div>

                                        <p className="text-xs font-black text-white font-mono border-l-2 border-[#00f0ff] pl-3 py-1">
                                            {redistributedKnowledge.knowledgeSnippet}
                                        </p>

                                        <div className="space-y-2 font-mono text-[9.5px]">
                                            {redistributedKnowledge.steps.map((step: string, i: number) => (
                                                <div key={i} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl space-y-1">
                                                    <span className="text-red-400 font-extrabold text-[8px] uppercase tracking-widest block">Étape {i+1} :</span>
                                                    <p className="text-gray-300 leading-relaxed">{step}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                                        <Terminal className="text-gray-600 animate-pulse" size={40} />
                                        <div className="space-y-1">
                                            <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Calcul de Connaissance Immédiat</h5>
                                            <p className="text-[9px] text-gray-500 max-w-sm leading-relaxed">
                                                Avant que quiconque de l’extérieur ne l’apprenne, NEXUS a déjà croisé la gravité locale, recoupé les consommations passées et les batteries disponibles pour vous orienter sain et sauf.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-[#10b981]/5 border border-[#10b981]/25 p-3 rounded-xl font-mono text-[8.5px] text-emerald-400 mt-4 leading-normal">
                                    <strong>Indépendance souveraine :</strong> NEXUS ne répond d'aucun profit d'entreprise. Son but d'implantation globale est la préservation vitale et la répartition optimale des moyens terrestres.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'public_transparency' && (
                        <motion.div 
                            key="public_transparency"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                        >
                            {/* Left part: Interactive Parameters where citizen can simulate and query */}
                            <div className="lg:col-span-6 bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-b border-white/5 pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Activity className="text-emerald-400 animate-pulse" size={13} />
                                        Saisie Démocratique & Modélisation Médicale Rétro-Active
                                    </span>
                                </div>

                                <p className="text-[9.5px] text-gray-400 leading-relaxed font-mono">
                                    Contrairement aux bureaucraties gouvernementales qui facturent des budgets forfaitaires surévalués, NEXUS comptabilise et soustrait en temps réel les défunts, les nouveau-nés (les bébés ne consomment pas de sirops adultes) pour calibrer la juste dose de ressources requise.
                                </p>

                                <div className="space-y-3.5 pt-2">
                                    {/* Flu Cases Slider */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-gray-400 font-mono">
                                            <span>Cas de Grippe Constatés (An)</span>
                                            <span className="text-[#00f0ff] font-bold">{fluCasesCount.toLocaleString()} CAS</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="10000" 
                                            max="250000" 
                                            step="500"
                                            value={fluCasesCount} 
                                            onChange={e => setFluCasesCount(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                                        />
                                    </div>

                                    {/* Deaths Slider */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-red-500 font-mono">
                                            <span>Morts Répertoriés (Soustraction Statistique)</span>
                                            <span className="text-red-500 font-bold">-{deathsCount.toLocaleString()} DÉCÈS</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="1000" 
                                            max="120000" 
                                            step="500"
                                            value={deathsCount} 
                                            onChange={e => setDeathsCount(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-500"
                                        />
                                        <p className="text-[7.5px] text-gray-500 font-mono">
                                            *Les personnes décédées cette année ne consommeront pas de sirop l’année suivante. Le stock de secours est diminué d’autant.
                                        </p>
                                    </div>

                                    {/* Births Slider */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-[#00f0ff] font-mono">
                                            <span>Bébés Nés (Allocation Neutre de Sirops Adultes)</span>
                                            <span className="text-[#00f0ff] font-bold">+{birthsCount.toLocaleString()} NOUVEAU-NÉS</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="5000" 
                                            max="80000" 
                                            step="200"
                                            value={birthsCount} 
                                            onChange={e => setBirthsCount(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                                        />
                                        <p className="text-[7.5px] text-gray-500 font-mono">
                                            *Le bébé né ne consomme pas de sirop. NEXUS stocke cette donnée de croissance pure sans budget superflu facturé au peuple.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1">
                                    <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest block font-mono">Audit Démocratique NEXUS :</span>
                                    <p className="text-[8px] text-gray-400 font-mono leading-relaxed">
                                        N’importe quel citoyen a accès à cet ajustement de comptes car "C'est notre argent et votre argent". Aucune donnée n'est dissimulée par des secrets d'État fictifs.
                                    </p>
                                </div>
                            </div>

                            {/* Right part: Dynamic Ledger & Financial Transparency where people track every single cent */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[8.5px] font-black px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded uppercase tracking-wider">
                                            Trésorerie Transparente & Prédictions Médicales
                                        </span>
                                        <span className="text-[9px] font-mono font-bold text-gray-500">NEXUS_LEDGER_A30</span>
                                    </div>

                                    {calculatedLedgerData ? (
                                        <div className="space-y-3 font-mono">
                                            {/* Top comparative stats box */}
                                            <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                                                <div className="flex justify-between items-center text-[10px]">
                                                    <span className="text-gray-400 font-bold uppercase">Consommation Standard Estimée</span>
                                                    <span className="text-red-400 font-extrabold">{calculatedLedgerData.standardGovAllocation.toLocaleString()} Flacons</span>
                                                </div>
                                                <div className="flex justify-between items-center text-[10px]">
                                                    <span className="text-[#00f0ff] font-bold uppercase">Approvisionnement Proactif NEXUS</span>
                                                    <span className="text-emerald-400 font-extrabold">{calculatedLedgerData.nexusProactiveAllocation.toLocaleString()} Flacons</span>
                                                </div>
                                                <div className="border-t border-white/5 pt-2 flex justify-between items-center text-[11px]">
                                                    <span className="text-white font-extrabold uppercase">Économie Publique Réinjectée</span>
                                                    <span className="text-[#00f0ff] font-black">{calculatedLedgerData.savedDollars} $ CAD (en cents purs)</span>
                                                </div>
                                            </div>

                                            {/* Citizens cent allocation details */}
                                            <div className="space-y-2">
                                                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block">
                                                    TRAÇAGE INTÉGRAL DE CHAQUE CENT SPÉRIQUE (Sur budget de base de 1$) :
                                                </span>
                                                {calculatedLedgerData.citizenCentTracking.map((sector: any, index: number) => (
                                                    <div key={index} className="p-2.5 bg-black/40 border border-[#00f0ff]/10 rounded-lg flex justify-between items-start gap-3">
                                                        <div className="space-y-0.5">
                                                            <div className="text-[9px] font-black text-white">{sector.sector}</div>
                                                            <div className="text-[8px] text-gray-500">{sector.detail}</div>
                                                        </div>
                                                        <div className="text-[11px] font-black text-emerald-400 shrink-0">{sector.cents} Cents</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-8 text-center text-gray-500 text-[10px]">
                                            Modélisation de la trésorerie en cours...
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 p-3 bg-purple-500/5 border border-purple-500/10 rounded-xl font-mono text-[8.5px] text-purple-300 leading-normal">
                                    <strong>Indépendance totale :</strong> NEXUS n'est pas conçu pour louer ou faire du profit. Son infrastructure surveille l'énergie d'échange globale pour redistribuer de la valeur de manière purement physique et factuelle.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'civilization_stability' && (
                        <motion.div 
                            key="civilization_stability"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                        >
                            {/* Left part: Interactive Parameters for Civilizational Drift Calibration */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-[#00f0ff]/20 border-b pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Globe className="text-[#00f0ff] animate-pulse" size={13} />
                                        Modélisation Omni-Adaptative de Dérive Systémique
                                    </span>
                                </div>

                                <p className="text-[9.5px] text-gray-400 leading-relaxed font-mono">
                                    Ajustez les curseurs ci-dessous pour observer en temps réel la simulation d’une crise ou dérivation sociétale. NEXUS calcule instantanément les points de rupture physiques et propose des stratégies de re-stabilisation autonomes.
                                </p>

                                <div className="space-y-3.5 pt-2">
                                    {/* Bureaucracy Weight */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-gray-400 font-mono">
                                            <span>Surcharge Bureaucratique & Intermédiaires</span>
                                            <span className="text-red-400 font-bold">{bureaucracyWeight}% d'inefficacité</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="10" 
                                            max="95" 
                                            value={bureaucracyWeight} 
                                            onChange={e => setBureaucracyWeight(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-500"
                                        />
                                        <p className="text-[7.5px] text-gray-500 font-mono">
                                            *Représente le bruit administratif et les dépenses perdues en formulaires et contrôles redondants.
                                        </p>
                                    </div>

                                    {/* Information Asymmetry */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-gray-400 font-mono">
                                            <span>Asymétrie d'Information (Secrets d'État/Privés)</span>
                                            <span className="text-amber-400 font-bold">{asymmetryIndex}% de rétention</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="5" 
                                            max="100" 
                                            value={asymmetryIndex} 
                                            onChange={e => setAsymmetryIndex(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500"
                                        />
                                        <p className="text-[7.5px] text-gray-500 font-mono">
                                            *Plus l'indice est haut, moins les citoyens connaissent l'allocation exacte de leurs impôts et ressources physiques.
                                        </p>
                                    </div>

                                    {/* Resource Loss Ratio */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-gray-400 font-mono">
                                            <span>Pertes Logistiques & Gaspillage d'Énergie</span>
                                            <span className="text-yellow-500 font-bold">{resourceLossRatio}% de gaspillage</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="5" 
                                            max="80" 
                                            value={resourceLossRatio} 
                                            onChange={e => setResourceLossRatio(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                                        />
                                        <p className="text-[7.5px] text-gray-500 font-mono">
                                            *Pertes physiques lors de la distribution alimentaire, du transport et du raffinage spéculatif.
                                        </p>
                                    </div>

                                    {/* Citizen Adaptability */}
                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1.5">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase tracking-wider text-emerald-400 font-mono font-bold">
                                            <span>Capacité de Résilience & Savoirs Pratiques locaux</span>
                                            <span className="text-emerald-400 font-bold">+{citizenAdaptability}% d'autonomie</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="10" 
                                            max="100" 
                                            value={citizenAdaptability} 
                                            onChange={e => setCitizenAdaptability(parseInt(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                                        />
                                        <p className="text-[7.5px] text-gray-500 font-mono">
                                            *Niveau de préparation civique au délestage d'énergie, premiers secours et ré-ingénierie par eux-mêmes.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1">
                                    <span className="text-[8px] font-black text-[#00f0ff] uppercase tracking-widest block font-mono">Thermodynamique Sociale :</span>
                                    <p className="text-[8px] text-gray-400 font-mono leading-relaxed">
                                        Un peuple informé qui auto-organise ses moyens physiques dérive 84% moins vite face aux chocs climatiques ou administratifs qu'une population centralisée opaque.
                                    </p>
                                </div>
                            </div>

                            {/* Right part: Drift Index Gauge, Automatic Answers to questions */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between space-y-5">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[8.5px] font-black px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded uppercase tracking-wider">
                                            Indice Global de Dérive de Civilisation
                                        </span>
                                        <span className="text-[9px] font-mono font-bold text-gray-500">NEXUS_DRIFT_S01</span>
                                    </div>

                                    {/* Big Meter */}
                                    <div className="p-4 bg-gradient-to-r from-red-500/5 via-[#00f0ff]/5 to-emerald-500/5 border border-white/5 rounded-2xl flex items-center justify-between font-mono">
                                        <div className="space-y-1">
                                            <div className="text-[8px] text-gray-500 uppercase tracking-widest">Niveau de Déviation</div>
                                            <div className={`text-2xl font-black ${driftIndex > 60 ? 'text-red-400 glow-red' : driftIndex > 40 ? 'text-amber-400' : 'text-[#00f0ff] animate-pulse font-extrabold text-3xl'}`}>
                                                {driftIndex}% {driftIndex > 60 ? '⚠️ DÉRIVE ÉLEVÉE' : driftIndex > 40 ? '⚡ TRANSITION' : '🛡️ EXTRÊME STABILITÉ'}
                                            </div>
                                            <div className="text-[8px] text-gray-400">
                                                Gaspillage estimé de l'énergie collective : <span className="text-red-400 font-bold">{wastedResourceEstPrct}%</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[8px] text-gray-500 uppercase tracking-widest">Potentiel Réel de Développement</div>
                                            <div className="text-xl font-black text-emerald-400">
                                                {potentialRealDevRating}/100 PTS
                                            </div>
                                        </div>
                                    </div>

                                    {/* Automatic Answers compiled for free accountability */}
                                    <div className="space-y-3 pt-2">
                                        <span className="text-[8.5px] font-black text-gray-400 uppercase tracking-widest block font-mono">
                                            REPONSES AUTOMATIQUES SOUVERAINES (COMPILATEUR DE QUESTIONS VITALES) :
                                        </span>
                                        
                                        {/* Toggle list */}
                                        <div className="grid grid-cols-2 gap-2">
                                            {automaticQueries.map((q) => (
                                                <button
                                                    key={q.id}
                                                    onClick={() => setSelectedQuestionId(q.id)}
                                                    className={`p-2 rounded-xl text-[9px] font-mono font-bold text-left border transition-all cursor-pointer flex flex-col justify-between h-[52px] ${
                                                        selectedQuestionId === q.id 
                                                            ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-white shadow-[0_0_10px_rgba(0,240,255,0.15)]' 
                                                            : 'bg-black/40 border-white/5 text-gray-400 hover:border-white/10 hover:text-white'
                                                    }`}
                                                >
                                                    <span className="truncate block w-full">{q.question}</span>
                                                    <span className="text-[7.5px] text-[#00f0ff] block mt-1 uppercase tracking-widest">{q.sub}</span>
                                                </button>
                                            ))}
                                        </div>

                                        {/* Answer Details Box */}
                                        <div className="p-3.5 bg-black/80 border border-white/5 rounded-xl space-y-2 font-mono">
                                            <div className="flex justify-between items-center text-[8px] border-b border-white/5 pb-1.5 text-gray-500">
                                                <span>Ajusté par Compilateur NEXUS</span>
                                                <span className="text-emerald-400 font-bold uppercase">{currentDocQuery.governanceStatus}</span>
                                            </div>
                                            <p className="text-[9.5px] text-gray-300 leading-relaxed">
                                                "{currentDocQuery.nexusAnswer}"
                                            </p>
                                            <div className="pt-1.5 flex justify-between items-center text-[8.5px] font-bold">
                                                <span className="text-gray-400">Impact Prédictif direct :</span>
                                                <span className="text-[#00f0ff]">{currentDocQuery.impactRating}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 bg-[#00f0ff]/5 border border-[#00f0ff]/10 rounded-xl font-mono text-[8.5px] text-[#00f0ff] leading-normal flex items-center gap-2">
                                    <div className="p-1.5 bg-[#00f0ff]/10 rounded border border-[#00f0ff]/20 shrink-0">
                                        <Zap size={11} className="text-[#00f0ff]" />
                                    </div>
                                    <p>
                                        <strong>Optimisation Globale :</strong> Notre programme compile automatiquement tous les aspects pour stopper les dérives de budgets inutiles. Le peuple en détient les clés mathématiques de contrôle.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'tsunami_cellular' && (
                        <motion.div 
                            key="tsunami_cellular"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono"
                        >
                            {/* Left panel: Tsunami Sensor feeds and triggers */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-[#00f0ff]/20 border-b pb-2 flex justify-between items-center">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <AlertOctagon className="text-red-500 animate-pulse" size={13} />
                                        S02: Alerte Sismique & Tsunami Précoce Planétaire
                                    </span>
                                </div>
                                <p className="text-[9.5px] text-gray-400 leading-relaxed">
                                    Saisie d'onde de fond marine : NEXUS détecte le choc à l'autre bout de la planète en moins d'une seconde et transmet instantanément l'alerte locale aux populations côtières.
                                </p>

                                <div className="space-y-3 pt-2">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
                                            <span className="text-[7.5px] text-gray-500 uppercase tracking-wider block">Hauteur de vague estimée</span>
                                            <div className="text-lg font-black text-red-400 animate-pulse">{waveHeight} Mètres</div>
                                            <input 
                                                type="range" 
                                                min="5" 
                                                max="60" 
                                                step="0.5"
                                                value={waveHeight} 
                                                onChange={e => setWaveHeight(parseFloat(e.target.value))} 
                                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-500"
                                            />
                                        </div>
                                        <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
                                            <span className="text-[7.5px] text-gray-500 uppercase tracking-wider block">Incursion dans les terres</span>
                                            <div className="text-lg font-black text-amber-500">{waveIntrusionDist} Mètres</div>
                                            <input 
                                                type="range" 
                                                min="100" 
                                                max="6000" 
                                                step="50"
                                                value={waveIntrusionDist} 
                                                onChange={e => setWaveIntrusionDist(parseInt(e.target.value))} 
                                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                        <label className="text-[7.5px] text-gray-400 uppercase tracking-wider block">Localisation exacte de la cible citoyenne :</label>
                                        <select 
                                            value={selectedCellCitizenLoc} 
                                            onChange={e => setSelectedCellCitizenLoc(e.target.value)}
                                            className="w-full bg-black/80 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] text-white outline-none"
                                        >
                                            <option value="Sainte-Luce Basse-Plage - Face au fleuve">Sainte-Luce Basse-Plage - Face au fleuve</option>
                                            <option value="Rimouski Quai & Basse-Ville (Altitude: 2m)">Rimouski Quai & Basse-Ville (Altitude: 2m)</option>
                                            <option value="Route de la Côte de Gaspé (L'Anse-à-Valleau)">Route de la Côte de Gaspé (L'Anse-à-Valleau)</option>
                                            <option value="Route 132 - Bas-Saint-Laurent zone submersible">Route 132 - Bas-Saint-Laurent zone submersible</option>
                                        </select>
                                    </div>

                                    <button 
                                        onClick={() => {
                                            setTsunamiTriggered(!tsunamiTriggered);
                                            if (!tsunamiTriggered) {
                                                setIsSendingSms(true);
                                                setTimeout(() => {
                                                    const detail = targetGroupType === 'groupe' 
                                                        ? `ALERTE SÉCURITÉ CIVILE NEXUS : Vague détectée suite à perturbation marine majeure côtière. Impact estimé dans 2h30. Hauteur : ${waveHeight}m. Incursion projetée : ${waveIntrusionDist}m. DIRECTIVE DE SURVIE DU GROUPE : Rejoindre immédiatement le point de ralliement surélevé de proximité (Altitude min requis : ${Math.round(waveHeight * 2.5)}m). Ne suivez pas les routes de plaine.`
                                                        : `ALERTE CELLULAIRE INDIVIDUELLE NEXUS : Danger majeur Tsunami dans 2h30. Localisation : ${selectedCellCitizenLoc}. Incursion : ${waveIntrusionDist}m. DIRECTIVE : Confinement vertical dans une structure en béton armé d'au moins 3 étages ou évacuation immédiate vers les hauteurs intérieures à plus de ${waveIntrusionDist}m de recul.`;
                                                    setSmsBroadcastedLog(detail);
                                                    setIsSendingSms(false);
                                                }, 800);
                                            } else {
                                                setSmsBroadcastedLog(null);
                                            }
                                        }}
                                        className={`w-full py-3 text-[10px] uppercase tracking-widest font-black rounded-xl transition-all cursor-pointer ${
                                            tsunamiTriggered 
                                                ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]' 
                                                : 'bg-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.25)]'
                                        }`}
                                    >
                                        {tsunamiTriggered ? "❌ Désactiver l'Alerte de Démonstration" : "⚡ Déclencher Alerte Marine & Diffuser Alertes SMS"}
                                    </button>
                                </div>
                            </div>

                            {/* Right panel: Active broadcast system visualization & smartphone simulator */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-[8px] text-gray-500">
                                        <span>Générateur Cellulaire d'Urgence Planétaire</span>
                                        <span className="text-[#00f0ff]">NEXUS_SMS_BROADCAST_WAVE</span>
                                    </div>

                                    {/* Timer and active hazard status */}
                                    <div className="bg-gradient-to-r from-red-950/20 to-black/60 border border-red-500/10 p-4 rounded-xl flex items-center justify-between">
                                        <div className="space-y-1">
                                            <span className="text-[7px] text-red-400 uppercase tracking-widest block font-bold">TEMPS COMMENCÉ DE PROPAGATION :</span>
                                            <span className="text-xl font-black font-mono text-red-500">
                                                {tsunamiTriggered ? "⚠️ TYPHON / TSUNAMI EN COURS" : "Aucun événement actif"}
                                            </span>
                                            <p className="text-[8px] text-gray-400">
                                                Incursion calculée : <span className="text-red-400 font-bold">{waveIntrusionDist} mètres à l'intérieur des terres</span>
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[7.5px] text-gray-500 block uppercase">Temps avant Impact</span>
                                            <span className="text-base font-black text-amber-500 font-mono">
                                                {tsunamiTriggered ? formatCountdown(tsunamiCountdown) : "02h 30m 00s"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Smartphone preview */}
                                    <div className="border border-white/10 rounded-2xl bg-black/80 p-3 relative max-w-sm mx-auto shadow-inner w-full">
                                        <div className="h-5 w-24 bg-white/5 rounded-full mx-auto mb-3 flex items-center justify-center">
                                            <span className="text-[6px] text-gray-500">NEXUS CAPTOR ACTIVE</span>
                                        </div>
                                        
                                        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl space-y-2">
                                            <div className="flex justify-between items-center text-[7.5px] font-black tracking-widest text-red-400 border-b border-red-500/20 pb-1">
                                                <span>⚠️ EMERGENCY BROADCAST / ALERTE SÉCURITÉ</span>
                                                <span className="animate-pulse text-red-500 font-black">LIVE</span>
                                            </div>
                                            {isSendingSms ? (
                                                <div className="py-8 text-center text-gray-500 text-[9px] animate-pulse">
                                                    Calcul de l'itinéraire optimal de survie...
                                                </div>
                                            ) : smsBroadcastedLog ? (
                                                <div className="space-y-2">
                                                    <p className="text-[9.2px] text-gray-205 leading-relaxed font-semibold">
                                                        "{smsBroadcastedLog}"
                                                    </p>
                                                    <div className="text-[7.5px] pt-1.5 text-emerald-400 font-bold border-t border-white/5 flex justify-between">
                                                        <span>Calculateur de proximité : COUPLÉ</span>
                                                        <span>Probabilité de Survie : 97.4%</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p className="text-[9px] text-gray-500 text-center py-6 leading-relaxed">
                                                    Veuillez cliquer sur le bouton de gauche pour simuler l'envoi d'une alerte géolocalisée immédiate à chaque citoyen selon ses coordonnées matérielles exactes.
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-3 text-center">
                                            <span className="text-[6.5px] text-gray-500">Alerte diffusée en 1 seconde • Canada Protect</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-3 bg-[#00f0ff]/5 border border-[#00f0ff]/10 rounded-xl text-[8.2px] text-gray-400 mt-4 leading-normal">
                                    <strong>Plan de survie après impact :</strong> NEXUS reste en ligne via satellites de proximité pour guider pas à pas les sinistrés isolés même en coupure réseau complète.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'emergency_dispatch' && (
                        <motion.div 
                            key="emergency_dispatch"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono"
                        >
                            {/* Left panel: Emergency details selector */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-[#00f0ff]/20 border-b pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <MapPin className="text-[#00f0ff]" size={13} />
                                        S02: Contrôle d'Urgence, Répartition de Secours & Planification Routière
                                    </span>
                                </div>

                                <p className="text-[9.5px] text-gray-400 leading-relaxed">
                                    Routage de secours en temps réel. Analyse les blocages routiers, identifie l'ambulance ou le sauveteur le plus proche, et trace un couloir d'accès exempt de trafic lourd.
                                </p>

                                <div className="space-y-3 pt-2">
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] text-gray-400 uppercase tracking-wider block">Secteur Local du Sinistre :</label>
                                        <input 
                                            type="text" 
                                            value={emergencyLoc} 
                                            onChange={e => setEmergencyLoc(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] text-white focus:border-[#00f0ff] outline-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="space-y-1">
                                            <label className="text-[7.5px] text-gray-400 uppercase tracking-wider block">Gravité du Sinistre :</label>
                                            <select 
                                                value={disasterSeverity} 
                                                onChange={e => setDisasterSeverity(e.target.value as any)}
                                                className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] text-white focus:border-[#00f0ff] outline-none"
                                            >
                                                <option value="MODERE">MODÉRÉ (Besoins locaux ordinaires)</option>
                                                <option value="SEVERE">SÉVÈRE (Inondations, décombres)</option>
                                                <option value="CATASTROPHIQUE">CATASTROPHIQUE (Urgence planétaire / Force Majeure)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1 flex flex-col justify-end">
                                            <button 
                                                onClick={runAmbulanceEmergencyDispatch}
                                                disabled={isDispatching}
                                                className="w-full py-2.5 bg-emerald-500 text-black hover:opacity-90 disabled:opacity-50 text-[9.5px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_12px_rgba(16,185,129,0.25)] flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                {isDispatching ? "Détection..." : "Calculer Itinéraire Optimal"}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1 text-[8.2px] text-gray-400 leading-normal">
                                    <strong>Redistribution Active :</strong> Cette analyse est connectée de manière passive au système anti-gaspillage de sirops d'adultes : nous économisons les intermédiaires pour financer les ambulances à coût de déploiement nul (0.00$).
                                </div>
                            </div>

                            {/* Right panel: Active route results & dispatcher terminal */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                                {dispatcherLog ? (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-wider text-emerald-400">
                                            <span>Routage de Secours Complété Nominale :</span>
                                            <span className="text-[#00f0ff]">ARRIVÉE EN {dispatcherLog.estimatedArrivalMinutes} MINS</span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
                                            <div>
                                                <span className="text-[7.5px] text-gray-500 uppercase tracking-wider block">Véhicule Coordonné</span>
                                                <strong className="text-xs text-white">{dispatcherLog.ambulanceId}</strong>
                                                <div className="text-[8px] text-gray-400">{dispatcherLog.nearestDepot}</div>
                                            </div>
                                            <div>
                                                <span className="text-[7.5px] text-[#00f0ff] uppercase tracking-wider block font-bold">Sauveteurs activés</span>
                                                <strong className="text-xs text-emerald-400">{dispatcherLog.firefightersAvailable} Secouristes</strong>
                                            </div>
                                        </div>

                                        <div className="p-3 bg-black/80 rounded-xl border border-white/5 space-y-2">
                                            <span className="text-[7.5px] text-gray-400 uppercase tracking-widest block font-bold">VECTEUR D'ACCÈS EXCLUSIF :</span>
                                            <p className="text-[9.5px] text-[#00f0ff] font-bold">{dispatcherLog.bypassRouteUsed}</p>
                                            <div className="text-[8px] text-gray-505">
                                                Cible clinique : <span className="text-white font-semibold">{dispatcherLog.activeTraumaProfile}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 border-t border-white/5 pt-3">
                                            <span className="text-[7.5px] text-gray-500 uppercase tracking-widest block font-bold">Télémétrie d’action passive :</span>
                                            {dispatcherLog.telemetryFeed.map((feed: string, i: number) => (
                                                <div key={i} className="text-[8.5px] text-gray-400 flex gap-2">
                                                    <span className="text-[#00f0ff] font-extrabold">&gt;</span>
                                                    <span>{feed}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                                        <MapPin className="text-gray-600 animate-bounce" size={40} />
                                        <div className="space-y-1">
                                            <h5 className="text-[10px] font-black text-white uppercase tracking-widest">En attente d'incidents</h5>
                                            <p className="text-[9px] text-gray-505 max-w-sm leading-relaxed">
                                                Définissez la localisation d'urgence à gauche puis lancez la simulation de routage. NEXUS identifiera les ambulances, calculera l'itinéraire d'évitement atmosphérique et allouera le soutien optimal.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="p-3 bg-purple-500/5 border border-purple-500/10 rounded-xl text-[8.2px] text-purple-300 leading-normal font-mono">
                                    <strong>Sécurité Publique :</strong> NEXUS trace le chemin physique réel en évitant les ponts fragiles d'après l'état du terrain mis à jour à la seconde.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'reconstruction_logic' && (
                        <motion.div 
                            key="reconstruction_logic"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono"
                        >
                            {/* Left panel: Plan selector and Sector state */}
                            <div className="lg:col-span-5 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-[#00f0ff]/20 border-b pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Layers className="text-[#00f0ff]" size={13} />
                                        S02: Séquenceur de Reconstruction Métamatériel (Plan 1-2-3)
                                    </span>
                                </div>

                                <p className="text-[9.5px] text-gray-400 leading-relaxed">
                                    En cas d'impact d'infrastructures (ex: lignes rompues, digues enfoncées), déterminez la stratégie de reconstruction. Renseignez la zone touchée et comparez les plans 1, 2 et 3.
                                </p>

                                <div className="space-y-3 pt-2">
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] text-gray-400 uppercase tracking-wider block">Zone / Infrastructure Endommagée :</label>
                                        <input 
                                            type="text" 
                                            value={damagedSector} 
                                            onChange={e => setDamagedSector(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] text-white focus:border-[#00f0ff] outline-none"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[7.5px] text-gray-400 uppercase tracking-widest block mb-1">Sélectionner le Plan Gouvernemental :</label>
                                        <div className="grid grid-cols-3 gap-1.5 font-mono">
                                            {[1, 2, 3].map(planNum => (
                                                <button
                                                    key={planNum}
                                                    onClick={() => setReconstructionPlanId(planNum as any)}
                                                    className={`py-2 text-[9px] font-black tracking-widest uppercase transition-all rounded-lg border cursor-pointer ${
                                                        reconstructionPlanId === planNum 
                                                            ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-white shadow-[0_0_10px_rgba(0,240,255,0.15)]' 
                                                            : 'bg-black/40 border-white/5 text-gray-500 hover:text-white'
                                                    }`}
                                                >
                                                    Plan {planNum}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-1 text-[8.2px] text-gray-400 leading-normal">
                                    <strong>Résilience Autonome :</strong> Nos structures s'adaptent selon les composants et métamatériaux restés intacts suite au sinistre, calculant l'effort minimal nécessaire sans intermédiaires commerciaux.
                                </div>
                            </div>

                            {/* Right panel: Active plan dynamic output */}
                            <div className="lg:col-span-7 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-[8px] text-gray-505">
                                        <span>Détails & Séquence d'Ingénierie Rétrograde</span>
                                        <span className="text-emerald-400 font-bold">Calculateur d'Allocation d'Efforts</span>
                                    </div>

                                    {/* Calculated output card */}
                                    <div className="p-4 bg-gradient-to-r from-emerald-500/5 to-black border border-emerald-500/10 rounded-xl space-y-3">
                                        <div className="text-xs font-black text-white border-b border-white/5 pb-2 uppercase tracking-wide">
                                            {getReconstructionPlanDetails(reconstructionPlanId, damagedSector).title}
                                        </div>

                                        <div className="grid grid-cols-2 gap-3.5 text-[9px]">
                                            <div>
                                                <span className="text-gray-500 block uppercase">Temps de Réalisation Réel :</span>
                                                <strong className="text-base font-black text-amber-400 font-mono">
                                                    {getReconstructionPlanDetails(reconstructionPlanId, damagedSector).duration}
                                                </strong>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 block uppercase">Effort & Effectifs Ciblés :</span>
                                                <strong className="text-xs font-black text-white">
                                                    {getReconstructionPlanDetails(reconstructionPlanId, damagedSector).workers}
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="space-y-1 text-[9px] border-t border-white/5 pt-2.5">
                                            <span className="text-gray-505 block uppercase font-bold text-[7.5px]">Composants & Matériaux requis :</span>
                                            <p className="text-gray-300 leading-relaxed">{getReconstructionPlanDetails(reconstructionPlanId, damagedSector).materials}</p>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[8px] pt-1.5 border-t border-white/5">
                                            <div className="p-2 bg-black/40 rounded-lg border border-white/5">
                                                <span className="text-gray-505 block uppercase font-bold">Coûts Additionnels Générés :</span>
                                                <span className="text-emerald-400 font-extrabold">0.00$ (Re-génération)</span>
                                            </div>
                                            <div className="p-2 bg-black/40 rounded-lg border border-white/5">
                                                <span className="text-gray-505 block uppercase font-bold">Garantie Technique :</span>
                                                <span className="text-emerald-400 font-extrabold">{getReconstructionPlanDetails(reconstructionPlanId, damagedSector).guaranteeState}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 bg-[#00f0ff]/5 border border-[#00f0ff]/10 rounded-xl text-[8.2px] text-gray-400 mt-4 leading-normal">
                                    <strong>Modèle de reconstruction :</strong> Le compilateur d'effort physique sélectionne prioritairement les matériaux issus de reliquats d'acier et batteries non répertoriés d'autres structures pour limiter le gaspillage planétaire et garantir la rapidité.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'survival_prob' && (
                        <motion.div 
                            key="survival_prob"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono"
                        >
                            {/* Left panel: Input conditions for survival odds */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                <div className="border-[#00f0ff]/20 border-b pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Users className="text-[#00f0ff] animate-pulse" size={13} />
                                        S02: Calculateur de Probabilités de Survie en Environnement Dégradé
                                    </span>
                                </div>

                                <p className="text-[9.5px] text-gray-400 leading-relaxed font-mono">
                                    Évaluation probabiliste locale : NEXUS compile les chances de survie et donne les conseils de proximité optimaux selon la composition du groupe et les ressources portées.
                                </p>

                                <div className="space-y-3.5 pt-2">
                                    {/* Toggle citizen type */}
                                    <div className="space-y-1">
                                        <label className="text-[7.5px] text-gray-400 uppercase tracking-widest block w-full text-left">Type de Ciblage :</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {(['individu', 'groupe'] as const).map(type => (
                                                <button
                                                    key={type}
                                                    onClick={() => setCitizenTypeSelection(type)}
                                                    className={`py-1.5 rounded-lg border text-[8px] font-black tracking-widest uppercase transition-all cursor-pointer ${
                                                        citizenTypeSelection === type 
                                                            ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff]' 
                                                            : 'bg-black/40 border-white/5 text-gray-500 hover:text-white'
                                                    }`}
                                                >
                                                    {type === 'individu' ? "👤 Individu Seul" : "👥 Groupe"}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {citizenTypeSelection === 'groupe' && (
                                        <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1">
                                            <div className="flex justify-between items-center text-[8.5px] uppercase text-gray-400 font-mono">
                                                <span>Taille du groupe :</span>
                                                <span className="text-[#00f0ff] font-bold">{survivalGroupSize} Personnes</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="2" 
                                                max="120" 
                                                value={survivalGroupSize} 
                                                onChange={e => setSurvivalGroupSize(parseInt(e.target.value))} 
                                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                                            />
                                        </div>
                                    )}

                                    <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-1">
                                        <div className="flex justify-between items-center text-[8.5px] uppercase text-gray-400 font-mono font-bold">
                                            <span>Distance à l'abri le plus proche :</span>
                                            <span className="text-amber-400 font-bold">{distanceToShelterKm} Randonnée (km)</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="0.2" 
                                            max="15.0" 
                                            step="0.1"
                                            value={distanceToShelterKm} 
                                            onChange={e => setDistanceToShelterKm(parseFloat(e.target.value))} 
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500"
                                        />
                                    </div>

                                    <div className="space-y-1 font-mono">
                                        <label className="text-[7.5px] text-gray-400 uppercase tracking-wider block">Matériel & Équipements de Secours Portés :</label>
                                        <input 
                                            type="text" 
                                            value={proximityShieldAssets} 
                                            onChange={e => setProximityShieldAssets(e.target.value)} 
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[10px] text-white focus:border-[#00f0ff] outline-none font-mono"
                                        />
                                    </div>

                                    <button 
                                        onClick={calculateSurvivalOdds}
                                        disabled={isCalculatingOdds}
                                        className="w-full py-3 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 border border-[#00f0ff]/40 text-[#00f0ff] disabled:opacity-50 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(0,240,255,0.15)] flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        {isCalculatingOdds ? "Calcul probabiliste en cours..." : "Simuler chances de survie & obtenir consignes optimales"}
                                    </button>
                                </div>
                            </div>

                            {/* Right panel: Survival results metric rendering */}
                            <div className="lg:col-span-6 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                                {survivalOddsResult ? (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-[8px] text-gray-500">
                                            <span>Résultat du Modulateur de Survie NEXUS</span>
                                            <span className="text-[#00f0ff] font-bold uppercase tracking-widest">NEXUS_SURVIVAL_ODDS</span>
                                        </div>

                                        {/* Odds Big Display */}
                                        <div className="p-4 bg-gradient-to-r from-[#00f0ff]/5 to-black border border-white/5 rounded-xl flex items-center justify-between">
                                            <div className="space-y-1">
                                                <span className="text-[7.5px] text-gray-505 uppercase tracking-widest block font-bold">Probabilité de Survie Estimée :</span>
                                                <div className={`text-2xl font-black font-mono ${
                                                    survivalOddsResult.pct > 75 ? 'text-emerald-400' :
                                                    survivalOddsResult.pct > 40 ? 'text-amber-400' : 'text-red-400 animate-pulse'
                                                }`}>
                                                    {survivalOddsResult.pct}% {
                                                        survivalOddsResult.pct > 75 ? '🛡️ SÉCURISÉ' :
                                                        survivalOddsResult.pct > 40 ? '⚠️ RISQUE MOYEN' : '🚨 MENACE MAJEURE'
                                                    }
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[7.5px] text-gray-505 uppercase block font-bold font-mono">Refuge de Ralliement :</span>
                                                <span className="text-[9.5px] text-white font-black block">{survivalOddsResult.closestShelterName}</span>
                                            </div>
                                        </div>

                                        {/* Directives */}
                                        <div className="p-3.5 bg-black/80 border border-white/5 rounded-xl space-y-1.5 font-mono text-[9.5px]">
                                            <span className="text-[8px] text-[#00f0ff] font-bold uppercase block tracking-wider">DIRECTIVE DE SURVIE ADAPTIVE :</span>
                                            <p className="text-gray-300 leading-relaxed font-semibold">
                                                "{survivalOddsResult.routeDirections}"
                                            </p>
                                        </div>

                                        <div className="space-y-1.5 border-t border-white/5 pt-3">
                                            <span className="text-[7.5px] text-gray-550 uppercase tracking-widest block font-bold">Vérifications Procédurales :</span>
                                            {survivalOddsResult.proactiveSteps.map((step: string, i: number) => (
                                                <div key={i} className="text-[8.5px] text-gray-300 flex gap-2">
                                                    <span className="text-[#00f0ff] font-extrabold">&gt;</span>
                                                    <span>{step}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                                        <Users className="text-gray-600 animate-pulse" size={40} />
                                        <div className="space-y-1">
                                            <h5 className="text-[10px] font-black text-white uppercase tracking-widest">En attente de paramètres de ciblage</h5>
                                            <p className="text-[9px] text-gray-505 max-w-sm leading-relaxed">
                                                Renseignez la taille du groupe, la distance de l'abri de secours et les objets en votre possession à gauche pour lancer la simulation probabiliste gouvernementale immédiate.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-[8.2px] text-emerald-400 leading-normal">
                                    <strong>Calcul de confiance :</strong> Le modèle d'échanges sociétaux de NEXUS se base sur la thermodynamique des isolations thermiques disponibles à la minute sur le tracé de ralliement.
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {subTab === 'risk_valuation' && (
                        <motion.div 
                            key="risk_valuation"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 font-mono text-left"
                        >
                            {/* TOP SUMMARY STRIP: SPECULATIVE TOTAL VALUE */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
                                <div className="md:col-span-2 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-5 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-3 text-emerald-500 opacity-20">
                                        <Coins size={40} className="animate-pulse" />
                                    </div>
                                    <span className="text-[7.5px] uppercase tracking-widest text-[#10b981] font-black block">VALUATION DE MARCHÉ EST. DE L'ARCHITECTURE (NEXUS OMEGA)</span>
                                    <div className="text-3xl font-black text-white mt-1.5 tracking-tight">
                                        ${((12.5 + (systemState.isGodMode ? 45.0 : 0.0) + (scenariosOptimizationLevel === 'sovereign' ? 8.2 : scenariosOptimizationLevel === 'god' ? 25.5 : 0.0)) * corporateMultiplier).toFixed(2)} Milliards USD
                                    </div>
                                    <span className="text-[8px] text-gray-400 block mt-1 leading-relaxed">
                                        Calcul spéculatif basé sur {systemState.gpuMetrics.tflops.toFixed(1)} ExaFLOPs de performance, la souveraineté IP de Tim Ash et le multiplicateur de marché acté de {corporateMultiplier.toFixed(1)}x.
                                    </span>
                                </div>

                                <div className="bg-black/30 border border-white/5 rounded-2xl p-4 flex flex-col justify-between text-left">
                                    <div>
                                        <span className="text-[7.5px] uppercase tracking-widest text-purple-400 font-bold block">SCORE DE RISQUE GLOBAL</span>
                                        <div className={`text-2xl font-black mt-2 ${
                                            (18 + (systemState.isGodMode ? 62 : 0) + (1.0 - systemState.gpuMetrics.stability) * 300) > 70 ? 'text-red-400 animate-pulse' : 'text-emerald-400'
                                        }`}>
                                            {(18 + (systemState.isGodMode ? 62 : 0) + (1.0 - systemState.gpuMetrics.stability) * 300).toFixed(1)}%
                                        </div>
                                    </div>
                                    <span className="text-[7.5px] font-bold text-gray-550 uppercase">
                                        NIVEAU : {systemState.isGodMode ? '⚡ OVERCLOCK PHYSIQUE ACTIF' : '✅ SOL COCON SECURISE (SANDBOX)'}
                                    </span>
                                </div>

                                <div className="bg-black/30 border border-white/5 rounded-2xl p-4 flex flex-col justify-between text-left">
                                    <div>
                                        <span className="text-[7.5px] uppercase tracking-widest text-[#00f0ff] font-bold block">POTENTIEL DE GAINS ANNUELS</span>
                                        <div className="text-2xl font-black text-white mt-2">
                                            +${((14.8 + (systemState.isGodMode ? 38.0 : 0.0)) * (scenariosOptimizationLevel === 'god' ? 2.5 : scenariosOptimizationLevel === 'sovereign' ? 1.6 : 1.0)).toFixed(1)} Md / an
                                        </div>
                                    </div>
                                    <span className="text-[7.5px] text-gray-550 uppercase font-black">Across 10 Secteurs de Soutien Principal</span>
                                </div>
                            </div>

                            {/* MAIN DASHBOARD BLOCK */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
                                
                                {/* 1. RISK ANALYSIS gauge and metrics */}
                                <div className="lg:col-span-5 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                    <div className="border-[#f59e0b]/20 border-b pb-2 flex justify-between items-center text-left">
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                            <AlertOctagon className="text-amber-500" size={13} />
                                            S03: Évaluation du Risque Systémique Global
                                        </span>
                                        <span className="text-[8px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 uppercase tracking-widest">REAL-TIME</span>
                                    </div>

                                    <div className="flex flex-col items-center justify-center py-4 relative">
                                        {/* GAUGE DISP */}
                                        <svg width="180" height="100" className="relative">
                                            {/* Static background arc */}
                                            <path 
                                                d="M 20 90 A 70 70 0 0 1 160 90" 
                                                fill="none" 
                                                stroke="#18181b" 
                                                strokeWidth="12" 
                                                strokeLinecap="round" 
                                            />
                                            {/* Dynamic active arc */}
                                            <path 
                                                d="M 20 90 A 70 70 0 0 1 160 90" 
                                                fill="none" 
                                                stroke={systemState.isGodMode ? "#f87171" : "#10b981"} 
                                                strokeWidth="12" 
                                                strokeLinecap="round" 
                                                strokeDasharray="219"
                                                strokeDashoffset={Math.max(0, 219 - (219 * (18 + (systemState.isGodMode ? 62 : 0) + (1.0 - systemState.gpuMetrics.stability) * 300)) / 100)}
                                                className="transition-all duration-1000"
                                            />
                                        </svg>
                                        <div className="absolute bottom-4 flex flex-col items-center">
                                            <span className="text-2xl font-black text-white">
                                                {(18 + (systemState.isGodMode ? 62 : 0) + (1.0 - systemState.gpuMetrics.stability) * 300).toFixed(1)}%
                                            </span>
                                            <span className="text-[7.5px] text-gray-500 uppercase font-black tracking-widest">Système Opérationnel</span>
                                        </div>
                                    </div>

                                    {/* Operations parameters table */}
                                    <div className="space-y-2 bg-black/40 p-3 rounded-xl border border-white/5">
                                        <span className="text-[7.5px] uppercase tracking-widest text-gray-500 block font-bold text-left">Vérifications de sûreté métrique:</span>
                                        <div className="grid grid-cols-2 gap-2 text-[8px] text-left">
                                            <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg flex flex-col">
                                                <span className="text-gray-500 text-[6.5px] uppercase">Rapport de Choc Tensoriel</span>
                                                <span className={`font-bold font-mono mt-0.5 ${systemState.isGodMode ? 'text-red-400' : 'text-emerald-400'}`}>
                                                    {systemState.isGodMode ? 'HAUT DÉBIT (MAX OVERCLOCK)' : 'SAIN (24.2 Exa TFLOPS)'}
                                                </span>
                                            </div>
                                            <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg flex flex-col">
                                                <span className="text-gray-500 text-[6.5px] uppercase">Gigue Neuronale Drift</span>
                                                <span className="font-bold font-mono mt-0.5 text-[#00f0ff]">
                                                    +{(0.002 + Math.random() * 0.003).toFixed(5)} RAD/S
                                                </span>
                                            </div>
                                            <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg flex flex-col">
                                                <span className="text-gray-500 text-[6.5px] uppercase">Température Substrat</span>
                                                <span className={`font-bold font-mono mt-0.5 ${systemState.isGodMode ? 'text-red-400' : 'text-emerald-400'}`}>
                                                    {systemState.isGodMode ? '84.2°C (ALERTE CHAUFFE)' : '38.4°C (STABLE)'}
                                                </span>
                                            </div>
                                            <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg flex flex-col">
                                                <span className="text-gray-500 text-[6.5px] uppercase">Noyau de Cocon Intègre</span>
                                                <span className="text-emerald-400 font-bold font-mono mt-0.5">
                                                    SABLE FIXE (GDPR_89.2)
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Box to toggle or test */}
                                    <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[8.2px] text-amber-500 leading-normal font-medium text-left">
                                        💡 <strong>Note de Sûreté :</strong> En activant l'accélération maximale (Bouton d'Overclock du Core en haut à droite), la capacité de calcul augmente de 5800% mais double les températures par effet Joule moléculaire, augmentant le niveau de risque d'exploitation globale.
                                    </div>
                                </div>

                                {/* 2. INTUITIVE ASSET VALUATION CONTROLS */}
                                <div className="lg:col-span-7 bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                    <div className="border-[#10b981]/20 border-b pb-2 flex justify-between items-center text-left">
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                            <Coins className="text-emerald-400" size={13} />
                                            S03: Speculative Financial Asset Valuation
                                        </span>
                                        <span className="text-[7.5px] font-mono text-gray-500 uppercase font-black">NEXUS_OMEGA_SECURE_STAMP</span>
                                    </div>

                                    <p className="text-[9.5px] text-gray-400 leading-relaxed font-mono text-left">
                                        Calculateur d'évaluation financière spéculative : calcule instantanément la valeur potentielle de rachat ou d'implantation commerciale de NEXUS en fonction d'un multiplicateur d'acquisition corporate appliqué à l'architecture.
                                    </p>

                                    {/* Interactive parameters & slider */}
                                    <div className="space-y-4 pt-1 bg-black/20 p-4 border border-white/5 rounded-xl text-left">
                                        <div className="space-y-1.5 w-full">
                                            <div className="flex justify-between items-center text-[8.5px] uppercase text-gray-400">
                                                <span>Multiplicateur Corporate d'Acquisition :</span>
                                                <span className="text-[#10b981] font-bold">{corporateMultiplier.toFixed(1)}x (Prime technologique)</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="0.5" 
                                                max="6.0" 
                                                step="0.1"
                                                value={corporateMultiplier} 
                                                onChange={e => setCorporateMultiplier(parseFloat(e.target.value))} 
                                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#10b981]"
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[7.5px] text-gray-400 uppercase tracking-widest block font-bold text-left">Sélection du Profil d'Analyse du Scénario :</label>
                                            <div className="grid grid-cols-3 gap-2">
                                                {[
                                                    { id: 'nominal', label: 'Nominal Standard', desc: 'S01 Baseline' },
                                                    { id: 'sovereign', label: 'Souveraineté Coordonnée', desc: 'Lignes Nationales' },
                                                    { id: 'god', label: 'Quantique Global', desc: 'Overclock Intégral' }
                                                ].map(level => (
                                                    <button
                                                        key={level.id}
                                                        onClick={() => setScenariosOptimizationLevel(level.id as any)}
                                                        className={`p-2 rounded-xl border text-[8px] flex flex-col items-center justify-center transition-all cursor-pointer ${
                                                            scenariosOptimizationLevel === level.id 
                                                                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold' 
                                                                : 'bg-black/40 border-white/5 text-gray-500 hover:text-white'
                                                        }`}
                                                    >
                                                        <span>{level.label}</span>
                                                        <span className="text-[6.5px] opacity-60 font-mono mt-0.5">{level.desc}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Breakdown values */}
                                    <div className="space-y-2 font-mono text-left">
                                        <span className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold">VENTILATION COMMERCIALE DES VALEURS DU SYSTEME OMEGA :</span>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                                                <span className="text-[7px] text-gray-500 uppercase block font-medium">Brevets & IP Inviolable</span>
                                                <span className="text-xs font-black text-white block mt-1">
                                                    ${(((12.5 + (systemState.isGodMode ? 45.0 : 0.0) + (scenariosOptimizationLevel === 'sovereign' ? 8.2 : scenariosOptimizationLevel === 'god' ? 25.5 : 0.0)) * corporateMultiplier) * 0.45).toFixed(2)} Md
                                                </span>
                                                <span className="text-[6.5px] text-gray-500 uppercase mt-0.5 block font-mono">Tim Ash Inscribed 1984</span>
                                            </div>
                                            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                                                <span className="text-[7px] text-gray-500 uppercase block font-medium">Capacité Matériel H200</span>
                                                <span className="text-xs font-black text-white block mt-1">
                                                    ${(((12.5 + (systemState.isGodMode ? 45.0 : 0.0) + (scenariosOptimizationLevel === 'sovereign' ? 8.2 : scenariosOptimizationLevel === 'god' ? 25.5 : 0.0)) * corporateMultiplier) * 0.25).toFixed(2)} Md
                                                </span>
                                                <span className="text-[6.5px] text-gray-500 uppercase mt-0.5 block font-mono">Substrate Cluster Liquid</span>
                                            </div>
                                            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                                                <span className="text-[7px] text-gray-500 uppercase block font-medium">Noeuds distribués planétaire</span>
                                                <span className="text-xs font-black text-white block mt-1">
                                                    ${(((12.5 + (systemState.isGodMode ? 45.0 : 0.0) + (scenariosOptimizationLevel === 'sovereign' ? 8.2 : scenariosOptimizationLevel === 'god' ? 25.5 : 0.0)) * corporateMultiplier) * 0.30).toFixed(2)} Md
                                                </span>
                                                <span className="text-[6.5px] text-gray-500 uppercase mt-0.5 block font-mono">S01 & S02 Mesh active</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* OPTIMIZATION PROJECTION panel (using area Recharts) */}
                            <div className="bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4 text-left">
                                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                    <div className="flex items-center gap-2">
                                        <TrendingUp className="text-[#00f0ff]" size={14} />
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest">
                                            S03: Simulation d'Optimisation des Coûts & Gains Sociétaux Estimés
                                        </span>
                                    </div>
                                    <span className="text-[8px] text-emerald-400 font-bold bg-emerald-500/5 px-2 py-0.5 border border-emerald-500/10 rounded uppercase">
                                        {scenariosOptimizationLevel === 'god' ? 'GAIN EXPONENTIEL (3.5x COUTS REDUITS)' : scenariosOptimizationLevel === 'sovereign' ? 'REDISTRIBUTION OPTIMALE AUTONOME' : 'MODE NOMINAL AUTOMATRICE'}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                                    <div className="lg:col-span-4 space-y-3 font-mono text-[9.5px]">
                                        <p className="text-gray-400 leading-relaxed font-semibold">
                                            Comparaison directe de l'effort de maintenance structurel et budgétaire traditionnel face à la compression autonome des gradients de l'architecture NEXUS :
                                        </p>
                                        <div className="p-3.5 bg-black/60 rounded-xl space-y-2 border border-white/5 text-[9px] text-left">
                                            <div className="flex justify-between text-[9.5px]">
                                                <span className="text-gray-500">Traditional IT Cost:</span>
                                                <span className="text-red-400 font-bold font-mono">$1,850M / an</span>
                                            </div>
                                            <div className="flex justify-between text-[9.5px] border-t border-white/5 pt-2">
                                                <span className="text-gray-500">NEXUS Net Operation:</span>
                                                <span className="text-emerald-400 font-bold font-mono">
                                                    ${(1850 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)).toFixed(0)}M / an
                                                </span>
                                            </div>
                                            <div className="flex justify-between text-[9.5px] border-t border-white/5 pt-2 font-black text-white">
                                                <span>Économie Générée :</span>
                                                <span className="text-emerald-400 font-mono">
                                                    -${(1850 - 1850 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)).toFixed(0)}M / an
                                                </span>
                                            </div>
                                        </div>
                                        <span className="text-[7.5px] text-gray-500 block uppercase italic">Visualisation interactive calculée sur 5 cycles de charge macro.</span>
                                    </div>

                                    {/* CHART PANEL */}
                                    <div className="lg:col-span-8 h-48 bg-black/40 border border-white/5 rounded-xl p-2 relative">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart
                                                data={[
                                                    { level: '10%', standardCost: 190, nexusCost: Math.round(190 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)) },
                                                    { level: '25%', standardCost: 480, nexusCost: Math.round(480 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)) },
                                                    { level: '50%', standardCost: 950, nexusCost: Math.round(950 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)) },
                                                    { level: '75%', standardCost: 1420, nexusCost: Math.round(1420 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)) },
                                                    { level: '100%', standardCost: 1850, nexusCost: Math.round(1850 * (scenariosOptimizationLevel === 'god' ? 0.05 : scenariosOptimizationLevel === 'sovereign' ? 0.15 : 0.40)) },
                                                ]}
                                                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                            >
                                                <XAxis dataKey="level" stroke="#4b5563" fontSize={8} />
                                                <YAxis stroke="#4b5563" fontSize={8} />
                                                <Tooltip 
                                                    contentStyle={{ backgroundColor: '#09090b', borderColor: '#3f3f46', borderRadius: '10px', fontSize: '9px', fontFamily: 'monospace' }} 
                                                    itemStyle={{ color: '#fff' }}
                                                />
                                                <Area type="monotone" dataKey="standardCost" stackId="1" stroke="#f87171" fill="#f87171" fillOpacity={0.05} name="Dépenses État ($M)" />
                                                <Area type="monotone" dataKey="nexusCost" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.15} name="S01 Redistribution ($M)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>

                            {/* SECTOR SCALABILITY MAP */}
                            <div className="bg-[#09090b]/40 border border-white/5 rounded-2xl p-5 space-y-4 text-left">
                                <div className="flex justify-between items-center border-[#00f0ff]/20 border-b pb-2">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Globe className="text-[#00f0ff]" size={13} />
                                        S03: Noeuds de Déploiement & Carte de Scalabilité Sectorielle
                                    </span>
                                    <span className="text-[8px] font-mono text-gray-500 uppercase font-black tracking-widest">AIGUILLAGE DE MAILLE MONDIALE NEXUS</span>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">
                                    {/* Connected SVG topology */}
                                    <div className="lg:col-span-5 bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center relative min-h-[220px]">
                                        <svg width="240" height="220" className="relative z-10 overflow-visible">
                                            {/* Outer orbital rings */}
                                            <circle cx="120" cy="110" r="80" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" strokeDasharray="5,5" />
                                            <circle cx="120" cy="110" r="45" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="1.5" />
                                            
                                            {/* Connected lines toward central nucleus */}
                                            {[
                                                { angle: 0 }, { angle: 36 }, { angle: 72 }, { angle: 108 }, { angle: 144 },
                                                { angle: 180 }, { angle: 216 }, { angle: 252 }, { angle: 288 }, { angle: 324 }
                                            ].map((line, idx) => {
                                                const rad = (line.angle * Math.PI) / 180;
                                                const tx = 120 + Math.cos(rad) * 80;
                                                const ty = 110 + Math.sin(rad) * 80;
                                                return (
                                                    <line 
                                                        key={idx} 
                                                        x1="120" 
                                                        y1="110" 
                                                        x2={tx} 
                                                        y2={ty} 
                                                        stroke="rgba(0, 240, 255, 0.08)" 
                                                        strokeWidth="1" 
                                                    />
                                                );
                                            })}

                                            {/* Golden core nucleus (Proprietary center Tim Ash) */}
                                            <circle cx="120" cy="110" r="15" fill="#f59e0b" fillOpacity={0.15} stroke="#f59e0b" strokeWidth="2" className="animate-pulse" />
                                            <text x="120" y="113" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold" fontFamily="monospace">NEXUS</text>

                                            {/* Render industry circles on outer ring */}
                                            {[
                                                { id: 'ENERGY', a: 0, label: 'Énergie' },
                                                { id: 'TRANSPORT', a: 36, label: 'Transport' },
                                                { id: 'WATER', a: 72, label: 'Eau' },
                                                { id: 'FINANCE', a: 108, label: 'Finance' },
                                                { id: 'HEALTH', a: 144, label: 'Santé' },
                                                { id: 'SECURITY', a: 180, label: 'Sécurité' },
                                                { id: 'FOOD', a: 216, label: 'Alim.' },
                                                { id: 'GOVERNMENT', a: 252, label: 'Gouv' },
                                                { id: 'IT_COMM', a: 288, label: 'IT' },
                                                { id: 'MANUFACTURING', a: 324, label: 'Prod' }
                                            ].map((node) => {
                                                const rad = (node.a * Math.PI) / 180;
                                                const cx = 120 + Math.cos(rad) * 80;
                                                const cy = 110 + Math.sin(rad) * 80;
                                                const isActive = selectedSectorNode === node.id;
                                                
                                                return (
                                                    <g 
                                                        key={node.id} 
                                                        className="cursor-pointer group"
                                                        onClick={() => setSelectedSectorNode(node.id)}
                                                    >
                                                        <circle 
                                                            cx={cx} 
                                                            cy={cy} 
                                                            r={isActive ? "10" : "7"} 
                                                            fill={isActive ? "#00f0ff" : "#09090b"} 
                                                            stroke={isActive ? "#00f0ff" : "rgba(255,255,255,0.15)"} 
                                                            strokeWidth="1.5" 
                                                            className="transition-all hover:stroke-white duration-300"
                                                        />
                                                        {isActive && (
                                                            <circle 
                                                                cx={cx} 
                                                                cy={cy} 
                                                                r="14" 
                                                                fill="none" 
                                                                stroke="#00f0ff" 
                                                                strokeWidth="1" 
                                                                strokeDasharray="3,3"
                                                                className="animate-spin-slow"
                                                            />
                                                        )}
                                                        <text 
                                                            x={cx} 
                                                            y={cy - 12} 
                                                            textAnchor="middle" 
                                                            fill={isActive ? "#00f0ff" : "#9ca3af"} 
                                                            fontSize="6.5" 
                                                            fontWeight={isActive ? "bold" : "normal"} 
                                                            fontFamily="monospace"
                                                        >
                                                            {node.label}
                                                        </text>
                                                    </g>
                                                );
                                            })}
                                        </svg>
                                        <span className="text-[7.5px] text-[#00f0ff] block font-bold mt-1 tracking-widest uppercase">CARTE DE SCALABILITÉ INTERACTIVE • CLIQUEZ SUR LES NOEUDS OCCIPITAUX</span>
                                    </div>

                                    {/* Sector Node details display */}
                                    <div className="lg:col-span-7 bg-black/20 border border-white/5 rounded-xl p-5 space-y-4 text-left">
                                        {(() => {
                                            const details: Record<string, { title: string, cap: string, gain: string, save: string, text: string }> = {
                                                ENERGY: { 
                                                    title: "Réseau Énergétique & Grille Électrique HydroManic", 
                                                    cap: "95% (Capacité d'exploitation active)", 
                                                    gain: "$2.4 Milliards / an", 
                                                    save: "$1.1 Milliards / an", 
                                                    text: "Régulation asynchrone prédictive de la centrale de la Manicouagan. Le cocon calcule les déphasages électromagnétiques en micro-latence pour neutraliser les pertes par effet couronne durant les hivers arctiques." 
                                                },
                                                TRANSPORT: { 
                                                    title: "Routage Rail-Route & Fluidification Logistique Est-Canadienne", 
                                                    cap: "88% (Réseau d'Aiguillage Synchronise)", 
                                                    gain: "$1.2 Milliards / an", 
                                                    save: "$850 Millions / an", 
                                                    text: "Synchronisation des entrées-sorties fluviales du Saint-Laurent avec le réseau ferroviaire national canado-américain. Le planificateur sectoriel supprime l'attente en cale sèche de 100% des navires marchands." 
                                                },
                                                WATER: { 
                                                    title: "Surveillance Hydrographique globale & Réseau Eau Potable", 
                                                    cap: "92% (Précision physique stérile)", 
                                                    gain: "$900 Millions / an", 
                                                    save: "$400 Millions / an", 
                                                    text: "Contrôle prédictif de débit des vannes régulatrices de Rimouski à Manicouagan, préservant la biosphère de l'intrusion saline grâce aux micro-capteurs d'aspiration couplés moléculairement." 
                                                },
                                                FINANCE: { 
                                                    title: "Trésorerie décentralisée & Comptabilité Souveraine", 
                                                    cap: "75% (Capacité d'absorption)", 
                                                    gain: "$4.8 Milliards / an", 
                                                    save: "$2.1 Milliards / an", 
                                                    text: "Distribution automatisée instantanée des parts de redevances civiques. Aucune intermédiation par des courtiers spéculatifs obscurs de Wall Street, le code garantit la possession directe de l'origine exclusive." 
                                                },
                                                HEALTH: { 
                                                    title: "Système de Santé Proactif & Gestion Locale des Médicaments", 
                                                    cap: "94% (Couverture de population)", 
                                                    gain: "$2.8 Milliards / an", 
                                                    save: "$1.9 Milliards / an", 
                                                    text: "Suivi médical automatisé sans gaspillage ni commande administrative sur-évaluée. Les sirops d'érables adjuvants et antibiotiques sont stockés selon les données démographiques lissées en temps réel." 
                                                },
                                                SECURITY: { 
                                                    title: "Sécurité d'Infrastructure Spatiale & Souveraineté Inviolable", 
                                                    cap: "99% (Fidélité asymétrique active)", 
                                                    gain: "$1.5 Milliards / an", 
                                                    save: "$1.2 Milliards / an", 
                                                    text: "Cryptage asymétrique s'exécutant sur le grand livre. Toute tentative de déstabilisation extérieure ou falsification du nom de Tim Ash bloque l'accès physique matériel par auto-défense logicielle." 
                                                },
                                                FOOD: { 
                                                    title: "Alimentation Locale Securisée & Suivi Maraîcher Réel", 
                                                    cap: "85% (Optimisation de flux)", 
                                                    gain: "$1.1 Milliards / an", 
                                                    save: "$600 Millions / an", 
                                                    text: "Surveillance de la chaîne de froid des distributeurs agricoles. La thermodynamique de conservation est recalibrée à la minute selon le flux de consommation citoyen des ménages." 
                                                },
                                                GOVERNMENT: { 
                                                    title: "Redressement Administratif & Purge des Budgets Superflus", 
                                                    cap: "80% (Capacité gouvernementale)", 
                                                    gain: "$800 Millions / an", 
                                                    save: "$3.5 Milliards / an", 
                                                    text: "Audit continu de l'allocation budgétaire étatique. Les dépenses d'organisation d'agences et frais d'honoraires administratifs superflus sont effacés en une passe de modélisation systémique." 
                                                },
                                                IT_COMM: { 
                                                    title: "Télécommunications Cellulaires de Secours & Maille Satellitaire", 
                                                    cap: "97% (Fidélité d'antenne)", 
                                                    gain: "$3.2 Milliards / an", 
                                                    save: "$1.5 Milliards / an", 
                                                    text: "Création instantanée d'un faisceau de signalisation indépendant en cas de rupture de fibre hertzienne, relayant les SMS vitaux de l'alerte Tsunami même en mode dégradé." 
                                                },
                                                MANUFACTURING: { 
                                                    title: "Productivité Micronique & Forge Photonique Robotisée", 
                                                    cap: "90% (Précision d'implantation)", 
                                                    gain: "$2.0 Milliards / an", 
                                                    save: "$1.3 Milliards / an", 
                                                    text: "Micro-calibration photonique robotique pour forger des isolateurs magnétiques de rechange. La fabrication s'active uniquement sur besoin physique calculé, évitant la sur-production." 
                                                }
                                            };

                                            const activeDetails = details[selectedSectorNode] || details.ENERGY;

                                            return (
                                                <div className="space-y-4">
                                                    <div>
                                                        <span className="text-[7.5px] text-[#00f0ff] uppercase block font-black leading-none">{selectedSectorNode} NODE ACTIVE DETECTED</span>
                                                        <h4 className="text-[11px] font-black text-white uppercase tracking-wider mt-1">{activeDetails.title}</h4>
                                                    </div>

                                                    <p className="text-[10px] text-gray-300 leading-relaxed italic font-semibold">
                                                        "{activeDetails.text}"
                                                    </p>

                                                    <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-3 font-mono text-[9px]">
                                                        <div>
                                                            <span className="text-gray-500 uppercase block font-bold">Gains Spéculatifs de Capacité:</span>
                                                            <span className="text-emerald-400 font-extrabold block">{activeDetails.gain} / an</span>
                                                        </div>
                                                        <div>
                                                            <span className="text-gray-500 uppercase block font-bold font-bold">Économies sur le Gaspillage:</span>
                                                            <span className="text-[#00f0ff] font-extrabold block">{activeDetails.save} / an</span>
                                                        </div>
                                                    </div>

                                                    <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-xl text-[8.5px] text-gray-400 flex justify-between items-center font-mono">
                                                        <span className="font-bold">Indice d'Implantation Centralisé :</span>
                                                        <span className="text-[#00f0ff] font-bold uppercase tracking-widest">{activeDetails.cap}</span>
                                                    </div>
                                                </div>
                                            );
                                        })()}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
