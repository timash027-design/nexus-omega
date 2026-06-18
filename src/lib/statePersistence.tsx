import React, { createContext, useContext, useState, useEffect } from "react";
import { doc, getDoc, setDoc, updateDoc, onSnapshot, serverTimestamp } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export interface SessionHistoryEntry {
  timestamp: number;
  type: string;
  details: string;
}

export interface NexusSnapshot {
  id: string;
  name: string;
  timestamp: number;
  agents?: any[];
  tasks?: any[];
  telemetry?: {
    stabilityOffset: number;
    energyDensity: number;
    globalEntropy: number;
  };
  dashboardSettings?: {
    selectedTheme: "Warning Red" | "Operational Green" | "Deep Void" | "Automatic";
    activeTab: string;
  };
}

export interface UserPersistedState {
  selectedTheme: "Warning Red" | "Operational Green" | "Deep Void" | "Automatic";
  activeTab: string;
  stabilityOffset: number;
  energyDensity: number;
  sessionHistory: SessionHistoryEntry[];
  autosaveEnabled: boolean;
  snapshots: NexusSnapshot[];
  activeSnapshotId: string;
  lastAutosavedAt: number;
}

interface StatePersistenceContextProps {
  persistedState: UserPersistedState;
  loading: boolean;
  updateThemePreference: (theme: UserPersistedState["selectedTheme"]) => Promise<void>;
  updateActiveTab: (tab: string) => Promise<void>;
  updateConfiguration: (updates: Partial<Pick<UserPersistedState, "stabilityOffset" | "energyDensity">>) => Promise<void>;
  logSessionEvent: (type: string, details: string) => Promise<void>;
  saveCustomSnapshot: (name: string, payload?: Partial<NexusSnapshot>) => Promise<void>;
  rollbackToSnapshot: (snapshotId: string) => Promise<void>;
  removeSnapshot: (snapshotId: string) => Promise<void>;
  toggleAutosave: () => Promise<void>;
  executeAutosave: (payload: Partial<NexusSnapshot>) => Promise<void>;
}

const defaultState: UserPersistedState = {
  selectedTheme: "Automatic",
  activeTab: "/",
  stabilityOffset: 0.0122,
  energyDensity: 1.5,
  sessionHistory: [],
  autosaveEnabled: true,
  snapshots: [],
  activeSnapshotId: "",
  lastAutosavedAt: 0,
};

const StatePersistenceContext = createContext<StatePersistenceContextProps | undefined>(undefined);

export const StatePersistenceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [persistedState, setPersistedState] = useState<UserPersistedState>(defaultState);
  const [loading, setLoading] = useState(true);

  // Monitor auth state changes first
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (!user) {
        setPersistedState(defaultState);
        setLoading(false);
      }
    });
    return unsubscribeAuth;
  }, []);

  // Set up snapshot listener once currentUser exists
  useEffect(() => {
    if (!currentUser) return;

    setLoading(true);
    const userDocRef = doc(db, "nexus_states", currentUser.uid);

    // Initial check and creation of state document if it doesn't exist
    const initializeDocument = async () => {
      try {
        const docSnap = await getDoc(userDocRef);
        if (!docSnap.exists()) {
          const initialData = {
            neural_throughput: 94.55,
            stability_index: 0.999,
            evolutions_count: 121,
            last_evolution: "AUTO_ATTUNEMENT_SOLO",
            engine_loop_count: 549,
            global_entropy: 0.012,
            selectedTheme: "Automatic",
            activeTab: window.location.pathname || "/",
            stabilityOffset: 0.0122,
            energyDensity: 1.5,
            sessionHistory: [
              {
                timestamp: Date.now(),
                type: "SESSION_ESTABLISHED",
                details: "Sovereign-grade state persistence established across reloads.",
              }
            ],
            updatedAt: serverTimestamp(),
          };
          await setDoc(userDocRef, initialData);
        } else {
          // Log returning session reload
          const data = docSnap.data();
          const currentHistory = (data.sessionHistory as SessionHistoryEntry[]) || [];
          
          // Bounded session history limit: 10 items (Zero-Trust rule compliance)
          const updatedHistory = [
            {
              timestamp: Date.now(),
              type: "SESSION_RELOADED",
              details: `Reloaded view sequence: ${window.location.pathname || "/"}`,
            },
            ...currentHistory
          ].slice(0, 10);

          await updateDoc(userDocRef, {
            sessionHistory: updatedHistory,
            updatedAt: serverTimestamp()
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `nexus_states/${currentUser.uid}`);
      }
    };

    initializeDocument();

    const unsubscribeSnapshot = onSnapshot(
      userDocRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setPersistedState({
            selectedTheme: data.selectedTheme || "Automatic",
            activeTab: data.activeTab || "/",
            stabilityOffset: typeof data.stabilityOffset === "number" ? data.stabilityOffset : 0.0122,
            energyDensity: typeof data.energyDensity === "number" ? data.energyDensity : 1.5,
            sessionHistory: data.sessionHistory || [],
            autosaveEnabled: data.autosaveEnabled !== false,
            snapshots: data.snapshots || [],
            activeSnapshotId: data.activeSnapshotId || "",
            lastAutosavedAt: data.lastAutosavedAt || 0,
          });
        }
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `nexus_states/${currentUser?.uid}`);
        setLoading(false);
      }
    );

    return unsubscribeSnapshot;
  }, [currentUser]);

  const updateThemePreference = async (theme: UserPersistedState["selectedTheme"]) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      await updateDoc(userDocRef, {
        selectedTheme: theme,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}`);
    }
  };

  const updateActiveTab = async (tab: string) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      await updateDoc(userDocRef, {
        activeTab: tab,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}`);
    }
  };

  const updateConfiguration = async (updates: Partial<Pick<UserPersistedState, "stabilityOffset" | "energyDensity">>) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      await updateDoc(userDocRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}`);
    }
  };

  const logSessionEvent = async (type: string, details: string) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        const currentHistory = (data.sessionHistory as SessionHistoryEntry[]) || [];
        const updatedHistory = [
          {
            timestamp: Date.now(),
            type,
            details,
          },
          ...currentHistory
        ].slice(0, 10); // Maintain strict bounded limit of 10

        await updateDoc(userDocRef, {
          sessionHistory: updatedHistory,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}`);
    }
  };

  const saveCustomSnapshot = async (name: string, payload?: Partial<NexusSnapshot>) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        const currentSnapshots = (data.snapshots || []) as NexusSnapshot[];
        const newSnapshot: NexusSnapshot = {
          id: `snap_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          name,
          timestamp: Date.now(),
          agents: payload?.agents || [],
          tasks: payload?.tasks || [],
          telemetry: {
            stabilityOffset: typeof payload?.telemetry?.stabilityOffset === "number" ? payload.telemetry.stabilityOffset : persistedState.stabilityOffset,
            energyDensity: typeof payload?.telemetry?.energyDensity === "number" ? payload.telemetry.energyDensity : persistedState.energyDensity,
            globalEntropy: typeof payload?.telemetry?.globalEntropy === "number" ? payload.telemetry.globalEntropy : 0.04
          },
          dashboardSettings: {
            selectedTheme: payload?.dashboardSettings?.selectedTheme || persistedState.selectedTheme,
            activeTab: payload?.dashboardSettings?.activeTab || persistedState.activeTab
          }
        };

        const updatedSnapshots = [newSnapshot, ...currentSnapshots].slice(0, 15); // limit 15 snapshots
        await updateDoc(userDocRef, {
          snapshots: updatedSnapshots,
          activeSnapshotId: newSnapshot.id,
          updatedAt: serverTimestamp()
        });

        await logSessionEvent("SNAPSHOT_CREATED", `Snapshot "${name}" committed to persistent timeline storage.`);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}/snapshots`);
    }
  };

  const rollbackToSnapshot = async (snapshotId: string) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        const currentSnapshots = (data.snapshots || []) as NexusSnapshot[];
        const snapshot = currentSnapshots.find(s => s.id === snapshotId);
        if (snapshot) {
          await updateDoc(userDocRef, {
            activeSnapshotId: snapshotId,
            stabilityOffset: snapshot.telemetry?.stabilityOffset ?? persistedState.stabilityOffset,
            energyDensity: snapshot.telemetry?.energyDensity ?? persistedState.energyDensity,
            selectedTheme: snapshot.dashboardSettings?.selectedTheme ?? persistedState.selectedTheme,
            updatedAt: serverTimestamp()
          });
          
          await logSessionEvent("SNAPSHOT_ROLLBACK", `Rolled back architecture matrix to snapshot "${snapshot.name}".`);
          
          // Emit a global event bus signal for live agents to hot-reload state!
          window.dispatchEvent(new CustomEvent("nexus-state-rollback", { detail: snapshot }));
        }
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}/rollback`);
    }
  };

  const removeSnapshot = async (snapshotId: string) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        const currentSnapshots = (data.snapshots || []) as NexusSnapshot[];
        const updatedSnapshots = currentSnapshots.filter(s => s.id !== snapshotId);
        await updateDoc(userDocRef, {
          snapshots: updatedSnapshots,
          updatedAt: serverTimestamp()
        });
        await logSessionEvent("SNAPSHOT_DELETED", `Archived snapshot deleted.`);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}/snapshots`);
    }
  };

  const toggleAutosave = async () => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      const updatedValue = !persistedState.autosaveEnabled;
      await updateDoc(userDocRef, {
        autosaveEnabled: updatedValue,
        updatedAt: serverTimestamp()
      });
      await logSessionEvent("AUTOSAVE_TOGGLED", `Autosave protocol set to: ${updatedValue ? "ENABLED" : "DISABLED"}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `nexus_states/${currentUser.uid}`);
    }
  };

  const executeAutosave = async (payload: Partial<NexusSnapshot>) => {
    if (!currentUser || !persistedState.autosaveEnabled) return;
    try {
      const userDocRef = doc(db, "nexus_states", currentUser.uid);
      await updateDoc(userDocRef, {
        lastAutosavedAt: Date.now(),
        // Checkpoint active states directly in the document root
        stabilityOffset: typeof payload?.telemetry?.stabilityOffset === "number" ? payload.telemetry.stabilityOffset : persistedState.stabilityOffset,
        energyDensity: typeof payload?.telemetry?.energyDensity === "number" ? payload.telemetry.energyDensity : persistedState.energyDensity,
        updatedAt: serverTimestamp()
      });
      // Dispatch a quiet custom event for components wishing to display local autosave logs
      window.dispatchEvent(new CustomEvent("nexus-autosave-completed", { detail: { timestamp: Date.now() } }));
    } catch (err) {
      console.warn("Silent background autosave note:", err);
    }
  };

  return (
    <StatePersistenceContext.Provider
      value={{
        persistedState,
        loading,
        updateThemePreference,
        updateActiveTab,
        updateConfiguration,
        logSessionEvent,
        saveCustomSnapshot,
        rollbackToSnapshot,
        removeSnapshot,
        toggleAutosave,
        executeAutosave,
      }}
    >
      {children}
    </StatePersistenceContext.Provider>
  );
};

export const useStatePersistence = () => {
  const context = useContext(StatePersistenceContext);
  if (context === undefined) {
    return {
      persistedState: defaultState,
      loading: false,
      updateThemePreference: async () => {},
      updateActiveTab: async () => {},
      updateConfiguration: async () => {},
      logSessionEvent: async () => {},
      saveCustomSnapshot: async () => {},
      rollbackToSnapshot: async () => {},
      removeSnapshot: async () => {},
      toggleAutosave: async () => {},
      executeAutosave: async () => {},
    };
  }
  return context;
};
