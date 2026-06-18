import React, { createContext, useContext, useState, useEffect } from "react";
import { doc, onSnapshot, setDoc, updateDoc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";
import { logger } from "./logger";

export interface SecurityUser {
  uid: string;
  email: string;
  displayName: string;
  role: string;
  clearanceLevel: number;
}

interface SecurityContextProps {
  role: string;
  clearanceLevel: number;
  loading: boolean;
  elevateClearance: (level: number, roleName: string) => Promise<void>;
  hasAccess: (requiredLevel: number) => boolean;
}

const SecurityContext = createContext<SecurityContextProps | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [role, setRole] = useState<string>("L1-BASIC");
  const [clearanceLevel, setClearanceLevel] = useState<number>(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (!user) {
        setRole("L1-BASIC");
        setClearanceLevel(1);
        setLoading(false);
      }
    });
    return unsubscribeAuth;
  }, []);

  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const userDocRef = doc(db, "users", currentUser.uid);

    // Set up a real-time snapshot listener for core credentials and clearance roles
    const unsubscribeSnapshot = onSnapshot(
      userDocRef,
      async (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          const userRole = data.role || "L1-BASIC";
          const userLevel = typeof data.clearanceLevel === "number" ? data.clearanceLevel : 1;
          
          setRole(userRole);
          setClearanceLevel(userLevel);
          logger.info(`Accreditation state loaded: ${userRole} (Level ${userLevel})`, { uid: currentUser.uid });
        } else {
          // Document does not exist yet; create it atomically
          try {
            await setDoc(userDocRef, {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName || "Operator",
              role: "L1-BASIC",
              clearanceLevel: 1,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            });
            setRole("L1-BASIC");
            setClearanceLevel(1);
          } catch (err) {
            console.error("Failed to compile empty user profile:", err);
          }
        }
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `users/${currentUser?.uid}`);
        setLoading(false);
      }
    );

    return unsubscribeSnapshot;
  }, [currentUser]);

  const elevateClearance = async (level: number, roleName: string) => {
    if (!currentUser) return;
    try {
      const userDocRef = doc(db, "users", currentUser.uid);
      await updateDoc(userDocRef, {
        role: roleName,
        clearanceLevel: level,
        updatedAt: new Date().toISOString()
      });
      setRole(roleName);
      setClearanceLevel(level);
      logger.info(`Clearance elevated to ${roleName} (Level ${level})`, { uid: currentUser.uid });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${currentUser.uid}`);
    }
  };

  const hasAccess = (requiredLevel: number) => {
    return clearanceLevel >= requiredLevel;
  };

  return (
    <SecurityContext.Provider
      value={{
        role,
        clearanceLevel,
        loading,
        elevateClearance,
        hasAccess,
      }}
    >
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (context === undefined) {
    throw new Error("useSecurity must be used within a SecurityProvider");
  }
  return context;
};
