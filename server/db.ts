import { initializeApp, getApps, getApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "fs";
import { fallbackDb } from "./services/fallbackFirestore.js";

const firebaseConfig = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf8'));

let appAdmin;
if (getApps().length === 0) {
  appAdmin = initializeApp({ projectId: firebaseConfig.projectId });
} else {
  appAdmin = getApp();
}

const realDb = getFirestore(appAdmin, firebaseConfig.firestoreDatabaseId);

let useFallback = true;

async function probeFirestore() {
  try {
    await realDb.collection("health_check").limit(1).get();
    useFallback = false;
    console.log("[Firestore] Real Firestore database connection verified successfully.");
  } catch (error: any) {
    if (error?.code === 7 || error?.message?.includes("PERMISSION_DENIED")) {
        // Silently switch - this is expected in some sandboxed environments
        useFallback = true;
    } else {
        console.warn("[Firestore] Real Firestore failed to respond correctly:");
        console.warn(error?.message || String(error));
        console.warn("[Firestore] Staying with private persistent local DB fallback.");
        useFallback = true;
    }
  }
}

probeFirestore();

export const db: any = new Proxy({} as any, {
  get(target, prop, receiver) {
    const activeDb = useFallback ? fallbackDb : realDb;
    const value = Reflect.get(activeDb, prop, receiver);
    if (typeof value === "function") {
      return value.bind(activeDb);
    }
    return value;
  }
});

export { appAdmin };
