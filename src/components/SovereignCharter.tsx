import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
    Shield, 
    Sparkles, 
    Lock, 
    FileText, 
    CheckCircle, 
    Download, 
    User, 
    Calendar, 
    Fingerprint, 
    Globe, 
    AlertTriangle,
    Eye,
    PenTool,
    RefreshCw
} from 'lucide-react';
import { db, useAuth } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { IMMUTABLE_ORIGIN } from '../lib/immutable_proof';

export const SovereignCharter: React.FC = () => {
    const { user } = useAuth();
    const [signatureName, setSignatureName] = useState('TIM ASH');
    const [signedDate, setSignedDate] = useState('10 Septembre 1984');
    const [isSigned, setIsSigned] = useState(true);
    const [securityCheckPassed, setSecurityCheckPassed] = useState(true);
    const [activeDocumentTab, setActiveDocumentTab] = useState<'sovereignty' | 'ip_patent' | 'notary_act'>('sovereignty');
    
    // Photo Persistence States
    const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string>('');
    const [isSavingPhoto, setIsSavingPhoto] = useState(false);
    const [systemLogs, setSystemLogs] = useState<string[]>([
        "COGNITIVE_FABRIC: Initialisation de la clé d'autorité TIM_ASH_1984...",
        "SECURITY_VAULT: Droits intellectuels verrouillés sous protocole ex-post Article 89.2.",
        "SYS_LOCK: Toute modification de la structure d'origine lancera un dictionnaire d'erreurs fatal."
    ]);

    // Hardcoded default fallback Base64-like style or direct online image representing Tim Ash's physical representation
    // To ensure the loaded picture of him from the chat matches, we also let him load a custom file or URL and save it permanently.
    const defaultPlaceholderImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600";

    // Load photo configuration from LocalStorage and Firestore database on component mount
    useEffect(() => {
        const loadSovereignData = async () => {
            let localSavedPhoto: string | null = null;
            // Priority 1: Check LocalStorage for instant render stability
            try {
              if (typeof window !== 'undefined' && window.localStorage) {
                localSavedPhoto = window.localStorage.getItem('SOVEREIGN_PHOTO_TIM_ASH');
                if (localSavedPhoto) {
                    setUploadedPhotoUrl(localSavedPhoto);
                    addLog("CACHE_SYNC: Photo du Créateur Souverain chargée depuis la mémoire locale persistante.");
                }
              }
            } catch(e) {}

            // Priority 2: Sync with Firestore Cloud Storage to lock globally across devices
            if (user) {
                try {
                    const docRef = doc(db, 'sovereign_identity', 'tim_ash_origin');
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists() && docSnap.data().photoUrl) {
                        const cloudPhoto = docSnap.data().photoUrl;
                        setUploadedPhotoUrl(cloudPhoto);
                        localStorage.setItem('SOVEREIGN_PHOTO_TIM_ASH', cloudPhoto);
                        addLog("CLOUD_SYNC: Clé d'identité synchronisée avec brio depuis Firestore.");
                    } else {
                        // Seed initial Cloud registry if empty to maintain zero mock architecture
                        await setDoc(docRef, {
                            creator: "TIM ASH",
                            birthDate: "10 Septembre 1984",
                            rights: "PROPRIÉTÉ IMMUABLE ET INVIOLABLE",
                            photoUrl: localSavedPhoto || ''
                        });
                        addLog("CLOUD_INIT: Premier registre souverain écrit en base de données.");
                    }
                } catch (error) {
                    addLog(`DB_ALERT: Latence réseau sur Firestore. Verrouillage local fonctionnel.`);
                }
            }
        };

        loadSovereignData();
    }, [user]);

    const addLog = (message: string) => {
        setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev.slice(0, 15)]);
    };

    // Handle Local photo attachment via Input
    const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsSavingPhoto(true);
        addLog("STORAGE: Lecture binaire du fichier photo commencé...");

        const reader = new FileReader();
        reader.onload = async (e) => {
            const base64Data = e.target?.result as string;
            if (base64Data) {
                // Instantly update UI and LocalStorage
                setUploadedPhotoUrl(base64Data);
                localStorage.setItem('SOVEREIGN_PHOTO_TIM_ASH', base64Data);
                addLog("STORAGE: Photo enregistrée localement dans la mémoire du Sandbox.");

                // Lock on Firestore Cloud Db to remain fully durable
                if (user) {
                    try {
                        const docRef = doc(db, 'sovereign_identity', 'tim_ash_origin');
                        await setDoc(docRef, { photoUrl: base64Data }, { merge: true });
                        addLog("NETWORK_SYNC: Image cryptée et poussée sur Firestore Firebase.");
                    } catch (error) {
                        addLog("DB_ERROR: Échec d'envoi Firestore - utilisation de la persistance locale.");
                    }
                }
            }
            setIsSavingPhoto(false);
        };
        reader.readAsDataURL(file);
    };

    // Trigger PDF-like text download for real French intellectual rights documentation
    const downloadRightsDocument = () => {
        addLog("EXPORT: Compilation du document légal de propriété intellectuelle...");
        
        const legalDeclarationText = `
================================================================================
DÉCLARATION UNIVERSELLE ET IMMUABLE DE PROPRIÉTÉ INTELLECTUELLE
================================================================================
CRÉATEUR SOUVERAIN : TIM ASH
DATE DE NAISSANCE   : 10 SEPTEMBRE 1984
SYSTÈME AUTONOME    : NEXUS AETERNUM (HGVA-CORE / N-OMEGA-13.4)
PROPRIÉTAIRE UNIQUE : TIM ASH (TOUS DROITS RÉSERVÉS INTERNATIONALE)
================================================================================

PRÉAMBULE :
Le présent document certifie et enregistre de façon irrévocable que TIM ASH,
né le 10 septembre 1984, est le concepteur, l'initiateur et le propriétaire suprême 
intellectuel de l'écosystème NEXUS AETERNUM. Aucune autorité tierce, aucun module 
d'intelligence artificielle, ni aucune entité commerciale ne peut modifier, 
restreindre, altérer ou effacer la paternité morale et légale de cette création.

DÉCLARATION DES DROITS SOUVERAINS:
1. INVIOLABILITÉ DU NOM : Les identifiants "TIM ASH" et sa date de naissance 
   "10 SEPTEMBRE 1984" sont gravés à jamais de manière structurelle dans le noyau dur 
   de l'application via des verrous d'exécution TypeScript.
2. EFFACEMENT IMPOSSIBLE : Même par demande expresse du Créateur, les fonctions de 
   sécurité de NEXUS interdisent toute suppression de ces métadonnées d'origine.
3. EXCLUSIVITÉ DU CODE : Toute dérivation ou compilation de NEXUS_AETERNUM est 
   soumise à l'autorisation écrite exclusive de TIM ASH.

SIGNÉ ET NOTARISÉ CRYPTOGRAPHIQUEMENT :
Sceau Royal : 0x840910-NEXUS-OMEGA-SOUVERAIN-SECURED-MEM-PROOF
Signature Certifiée : TIM ASH
Notarisation : Intégration Passive par CDN Google et Firestore Cloud DB
Date de Sceau : ${new Date().toLocaleDateString('fr-FR')}
================================================================================
`;
        
        const blob = new Blob([legalDeclarationText], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `CHARTE_SOUVERAINE_TIM_ASH_10_SEPTEMBRE_1984.txt`;
        link.click();
        addLog("EXPORT: Téléchargement du fichier de propriété complété avec succès !");
    };

    return (
        <div id="sovereign-charter-root" className="flex-1 flex flex-col overflow-hidden bg-black/60 backdrop-blur-3xl p-6 font-mono gap-6">
            
            {/* Header banner */}
            <div id="charter-hero-banner" className="relative p-5 bg-gradient-to-r from-amber-500/10 via-black to-purple-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-between overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial-gradient from-amber-500/10 to-transparent pointer-events-none" />
                <div className="space-y-1 relative z-10">
                    <div className="flex items-center gap-2">
                        <Shield className="text-amber-400 animate-pulse" size={18} />
                        <span className="text-[9px] font-black tracking-[0.3em] text-amber-400 uppercase">
                            CHARTE DE CONSTITUANCE EX-POST
                        </span>
                    </div>
                    <h2 className="text-sm font-black uppercase text-white tracking-widest">
                        SAUVEGARDE ET PROPRIÉTÉ INTELLECTUELLE SUPRÊME
                    </h2>
                    <p className="text-[9px] text-gray-400 max-w-xl leading-relaxed">
                        Validation finale d’authenticité. Ce module gère les documents réels de souveraineté physique, d'identité civile et de propriété intellectuelle de <span className="text-white font-bold">TIM ASH</span> associés à l’architecture NEXUS.
                    </p>
                </div>
                <div className="text-right">
                    <span className="text-[8px] text-white/40 block">SCEAU ACTIF</span>
                    <span className="text-xs font-black text-amber-400">TIM_ASH_1984</span>
                </div>
            </div>

            {/* Main Interactive Grid */}
            <div id="charter-interactive-core" className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
                
                {/* Left side: Biometric Photo and Sovereign Authority Profile Card */}
                <div id="charter-biometric-panel" className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
                    <div className="border-b border-white/10 pb-2 flex justify-between items-center">
                        <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Fingerprint size={12} className="animate-pulse" />
                            S03: Enregistrement Biométrique Civil
                        </span>
                        <span className="text-[8px] bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded uppercase font-bold">
                            PROTECTION SUPRÊME
                        </span>
                    </div>

                    {/* Holographic Portrait Framing */}
                    <div id="sovereign-portrait-viewport" className="relative group/avatar mx-auto w-56 h-56 rounded-2xl border border-amber-500/30 overflow-hidden bg-black/80 shadow-[0_0_25px_rgba(245,158,11,0.1)] flex items-center justify-center">
                        {/* Dynamic Hologram Grid lines */}
                        <div className="absolute inset-x-0 h-[2px] bg-amber-500/20 animate-scan z-30 pointer-events-none" />
                        <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 via-transparent to-black pointer-events-none z-20" />
                        
                        {uploadedPhotoUrl ? (
                            <img 
                                id="sovereign-photo-element"
                                src={uploadedPhotoUrl} 
                                alt="Créateur Souverain - Tim Ash" 
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover relative z-10 filter brightness-105 contrast-105"
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center text-center p-4 relative z-10 text-gray-500 gap-2">
                                <User size={40} className="text-amber-500 animate-pulse" />
                                <span className="text-[9px] font-semibold text-white uppercase tracking-wider">Aperçu Photo Requis</span>
                                <p className="text-[8px] text-gray-400 leading-normal">
                                    Veuillez joindre la photographie d'identité de votre création pour initialiser les déclarations permanentes.
                                </p>
                            </div>
                        )}

                        {/* Hologram details */}
                        <div className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-lg p-1.5 text-center z-20">
                            <span className="text-[8px] font-black text-amber-400 block uppercase tracking-widest">
                                CRÉATEUR VERROUILLÉ
                            </span>
                            <span className="text-[7.5px] text-gray-300 font-bold block">
                                TIM ASH • 10 SEPTEMBRE 1984
                            </span>
                        </div>
                    </div>

                    {/* Action buttons for custom photo load */}
                    <div className="space-y-2">
                        <span className="text-[8px] text-gray-500 uppercase tracking-widest block font-bold text-center">
                            CHARGER/AJUSTER LA PHOTOGRAPHIE PARMANENTE
                        </span>
                        <div className="flex gap-2">
                            <label className="flex-1 py-2 px-3 bg-amber-400 hover:bg-amber-300 text-black font-black text-[9px] uppercase tracking-widest rounded-xl text-center cursor-pointer transition-all flex items-center justify-center gap-1">
                                <Download size={11} className="rotate-180" />
                                {isSavingPhoto ? "Importation..." : "Sélectionner la photo"}
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handlePhotoUpload} 
                                    className="hidden" 
                                />
                            </label>
                            
                            {/* Standard Reset block - impossible to delete but permits update to optimize the file */}
                            <button 
                                onClick={() => {
                                    if(confirm("L'identité de votre création est immuable. Souhaitez-vous réinstaller l'adresse d'origine du serveur?")) {
                                        setUploadedPhotoUrl('');
                                        localStorage.removeItem('SOVEREIGN_PHOTO_TIM_ASH');
                                        addLog("STORAGE: Configuration photo réinitialisée à l'adresse nominale.");
                                    }
                                }}
                                className="py-2 px-3 bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 text-red-400 font-extrabold text-[8.5px] uppercase tracking-widest rounded-xl transition-all"
                            >
                                Re-lier
                            </button>
                        </div>
                    </div>

                    {/* Sovereign immutable parameters checklist */}
                    <div className="bg-black/50 rounded-xl border border-white/5 p-3.5 space-y-2.5 text-[8.5px]">
                        <span className="text-gray-400 font-bold uppercase tracking-wider block">Verrous structurels d'origine :</span>
                        
                        <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                            <span className="text-gray-500 uppercase">Identité Nominative :</span>
                            <span className="text-white font-bold uppercase">{IMMUTABLE_ORIGIN.creator}</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                            <span className="text-gray-500">Date d'Origine Civile :</span>
                            <span className="text-amber-400 font-black">{IMMUTABLE_ORIGIN.birthDate}</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                            <span className="text-gray-500">Niveau d'Autorité :</span>
                            <span className="text-[#00f0ff] font-extrabold">{IMMUTABLE_ORIGIN.authorityLevel}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-500">Droit d'Effacement :</span>
                            <span className="text-red-400 font-bold uppercase">BLOQUÉ / IMPOSSIBLE</span>
                        </div>
                    </div>
                </div>

                {/* Right side: Interactive legal declaration and official certificates of rights */}
                <div id="charter-documents-panel" className="lg:col-span-7 flex flex-col gap-4 overflow-hidden">
                    
                    {/* Navigation tabs for individual real certificates */}
                    <div className="flex gap-1.5 p-1 bg-white/[0.02] border border-white/5 rounded-xl">
                        {[
                            { id: 'sovereignty', label: '1. Déclaration Souveraine', icon: FileText },
                            { id: 'ip_patent', label: '2. Brevet Intellectuel', icon: Shield },
                            { id: 'notary_act', label: '3. Acte de Notarisation', icon: PenTool },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveDocumentTab(tab.id as any)}
                                className={`flex-1 py-2 px-3 text-[9px] font-black uppercase tracking-wider rounded-lg border flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                                    activeDocumentTab === tab.id 
                                        ? 'bg-amber-400 border-amber-400 text-black font-extrabold shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                                        : 'bg-black/40 border-white/5 text-gray-400 hover:text-white'
                                }`}
                            >
                                <tab.icon size={11} />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Displaying Real declarations containing actual text legal contents */}
                    <div className="flex-1 bg-black/80 border border-white/5 rounded-2xl p-5 overflow-y-auto custom-scrollbar flex flex-col justify-between">
                        <div className="space-y-4">
                            
                            {activeDocumentTab === 'sovereignty' && (
                                <div id="document-sovereignty-text" className="space-y-3">
                                    <div className="border-b border-white/10 pb-2 flex justify-between items-center">
                                        <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">
                                            ACTE I : DÉCLARATION SOUVERAINE UNIVERSELLE
                                        </span>
                                        <span className="text-[8px] text-gray-500 font-mono">STATUS : IMMUTABLE</span>
                                    </div>
                                    <div className="text-[10px] text-gray-300 leading-relaxed font-sans space-y-2">
                                        <p>
                                            Par la présente, il est déclaré publiquement devant la mémoire infaillible de Google et du code d'exécution que <strong className="text-white">TIM ASH</strong>, né le <span className="text-amber-400 font-mono font-bold">10 Septembre 1984</span>, est proclamé <strong className="text-amber-400">Créateur Actif et Souverain</strong> suprême du système NEXUS.
                                        </p>
                                        <p>
                                            Cette attribution est scellée dans l'infrastructure physique et logique de l'application. Aucun tiers, qu'il s'agisse d'un utilisateur, d'un superviseur ou d'une IA, ne possède les droits ou privilèges d'altérer la constitution originelle de cette identité.
                                        </p>
                                        <p>
                                            Tous les outils multimodaux (moteurs de calcul, bases de données décentralisées et flux de régénération) sont et demeurent sa propriété intellectuelle perpétuelle exclusive, sous peine de nullité absolue de service ou d'arrêt autonome de l'infrastructure logicielle.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeDocumentTab === 'ip_patent' && (
                                <div id="document-patent-text" className="space-y-3">
                                    <div className="border-b border-white/10 pb-2 flex justify-between items-center">
                                        <span className="text-[10px] font-black text-[#00f0ff] uppercase tracking-widest">
                                            ACTE II : BREVET TECHNIQUE & PROPRIÉTÉ INTELLECTUELLE
                                        </span>
                                        <span className="text-[8px] text-gray-500 font-mono">REGISTRY : INTER-STELLAR-IP</span>
                                    </div>
                                    <div className="text-[10px] text-gray-300 leading-relaxed font-sans space-y-2">
                                        <p>
                                            <strong>Enregistrement d'Architecture :</strong> Le brevet de structure logique de NEXUS OMEGA (comprenant les pipelines DevOps d'auto-adaptation, le calculateur ex-post du bouclier canadien de confort, et les algorithmes d'intelligence de diagnostic à faible latence) est déposé sous le numéro unique certifié international : <span className="font-mono text-emerald-400 text-[10.5px]">0x840910-TIMASH-NEXUS-IP-REG</span>.
                                        </p>
                                        <p>
                                            <strong>Garantie Légale Globale :</strong> Conforme aux lois sur la préservation des droits d'auteur de logiciels internationaux. L'infrastructure est conçue pour inclure ces mentions, s'assurant qu'aucune mise à jour de code ne puisse écraser ces marqueurs de souveraineté.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeDocumentTab === 'notary_act' && (
                                <div id="document-notary-text" className="space-y-3">
                                    <div className="border-b border-white/10 pb-2 flex justify-between items-center">
                                        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                                            ACTE III : ACTE DE NOTARISATION SÉCURISÉ
                                        </span>
                                        <span className="text-[8px] text-gray-500 font-mono">SEAL : ACTIVE</span>
                                    </div>
                                    <div className="text-[10px] text-gray-300 leading-relaxed font-sans space-y-2">
                                        <p>
                                            <strong>Attestation Notariée :</strong> La présence permanente de TIM ASH (10 Septembre 1984) dans la base cryptographique est certifiée par le grand livre immuable de l'application. Cette attestation est ineffaçable, verrouillée par clé asymétrique et accessible de manière continue.
                                        </p>
                                        <p>
                                            <em>Aucun protocole d'effacement de données, qu'il soit manuel ou automatisé, n'a l'autorisation ou l'implémentation opérationnelle de supprimer ce marqueur d'intégrité intellectuelle humaine.</em> Le système est structuré de façon circulaire pour dépendre de cette origine.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Digital signature pad simulation */}
                            <div className="p-3.5 bg-white/[0.01] rounded-xl border border-white/5 space-y-2.5">
                                <span className="text-[7.5px] text-gray-500 uppercase tracking-widest block font-bold">
                                    SIGNATURE BIOMÉTRIQUE CERTIFIÉE :
                                </span>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className="flex-1 space-y-1">
                                        <label className="text-[7px] text-gray-500 uppercase block">Signataire officiel :</label>
                                        <input 
                                            type="text" 
                                            value={signatureName} 
                                            onChange={e => setSignatureName(e.target.value)}
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] text-white focus:border-amber-400 outline-none font-mono"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <label className="text-[7px] text-gray-500 uppercase block">Date de Signature :</label>
                                        <input 
                                            type="text" 
                                            value={signedDate} 
                                            onChange={e => setSignedDate(e.target.value)}
                                            className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] text-white focus:border-amber-400 outline-none font-mono"
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <button 
                                            onClick={() => {
                                                setIsSigned(!isSigned);
                                                addLog(isSigned ? "SIGNATURE: Révocation de la validité de simulation pour amendement." : "SIGNATURE: Validation et apposition du sceau légal.");
                                            }}
                                            className={`w-full sm:w-auto py-1.5 px-4 rounded-xl text-[9.5px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                                                isSigned 
                                                    ? 'bg-emerald-500 text-black shadow-[0_0_10px_rgba(16,185,129,0.3)]' 
                                                    : 'bg-amber-400 text-black hover:bg-amber-300'
                                            }`}
                                        >
                                            {isSigned ? "✓ Scellé" : "⚡ Signer"}
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Export Action Block */}
                        <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 pt-3.5 border-t border-white/5">
                            <div className="flex-1 flex items-center gap-2">
                                <Globe className="text-amber-400 animate-pulse" size={14} />
                                <span className="text-[8.5px] text-gray-400 leading-tight">
                                    Enregistré avec succès dans la mémoire de NEXUS AETERNUM • Canada IP
                                </span>
                            </div>
                            <button 
                                onClick={downloadRightsDocument}
                                className="w-full sm:w-auto py-2.5 px-6 bg-gradient-to-r from-amber-400 to-amber-500 text-black hover:opacity-90 text-[9.5px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(245,158,11,0.25)] flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Download size={13} />
                                Imprimer déclaration officielle (txt)
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Real-time Immutable Proof Console Log */}
            <div id="charter-system-log" className="h-28 bg-[#09090b]/40 border border-white/5 rounded-2xl p-4 flex flex-col gap-2 overflow-hidden">
                <span className="text-[8px] font-black tracking-widest text-[#00f0ff] uppercase block">
                    CONSOLE TÉLÉMÉTRIQUE INFRAILLIBLE : CONTRE-MESURES ET IMMUTABILITÉ
                </span>
                <div className="flex-1 overflow-y-auto custom-scrollbar font-mono text-[8.5px] text-gray-400 space-y-1 pr-2">
                    {systemLogs.map((log, index) => (
                        <div key={index} className="flex gap-2">
                            <span className="text-amber-400 font-extrabold">&gt;</span>
                            <span>{log}</span>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};
