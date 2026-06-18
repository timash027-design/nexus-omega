import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { publishToChannel } from "./pubsub";

// Schema validation helpers to enforce proper request types and prevent value poisoning
export function validateUserPayload(data: any, isUpdate = false) {
  if (typeof data !== "object" || data === null) {
    throw new Error("Payload must be a complete JSON object");
  }

  const errors: string[] = [];

  if (!isUpdate) {
    if (!data.uid || typeof data.uid !== "string" || data.uid.trim() === "") {
      errors.push("uid must be a non-empty string");
    }
    if (!data.email || typeof data.email !== "string" || !data.email.includes("@")) {
      errors.push("email must be a valid email address string");
    }
  } else {
    if (data.email !== undefined && (typeof data.email !== "string" || !data.email.includes("@"))) {
      errors.push("email must be a valid email address string");
    }
  }

  if (data.displayName !== undefined && typeof data.displayName !== "string") {
    errors.push("displayName must be a string");
  }
  if (data.photoURL !== undefined && typeof data.photoURL !== "string") {
    errors.push("photoURL must be a string");
  }
  if (data.role !== undefined && typeof data.role !== "string") {
    errors.push("role must be a string");
  }
  if (data.clearanceLevel !== undefined && typeof data.clearanceLevel !== "number") {
    errors.push("clearanceLevel must be a number");
  }

  if (errors.length > 0) {
    throw new Error(`Validation Error: ${errors.join(", ")}`);
  }
}

export function validateSectorPayload(data: any, isUpdate = false) {
  if (typeof data !== "object" || data === null) {
    throw new Error("Payload must be a complete JSON object");
  }

  const errors: string[] = [];

  if (!isUpdate) {
    if (!data.name || typeof data.name !== "string" || data.name.trim() === "") {
      errors.push("sector ID/name must be a non-empty string");
    }
  }

  if (data.status !== undefined && !["OPTIMAL", "STABLE", "DEGRADED", "CRITICAL"].includes(data.status)) {
    errors.push("status must be one of: OPTIMAL, STABLE, DEGRADED, CRITICAL");
  }
  if (data.load_pct !== undefined && (typeof data.load_pct !== "number" || data.load_pct < 0 || data.load_pct > 1)) {
    errors.push("load_pct must be a number between 0 and 1");
  }
  if (data.efficiency !== undefined && (typeof data.efficiency !== "number" || data.efficiency < 0 || data.efficiency > 1)) {
    errors.push("efficiency must be a number between 0 and 1");
  }
  if (data.nodes_active !== undefined && (typeof data.nodes_active !== "number" || data.nodes_active < 0)) {
    errors.push("nodes_active must be a non-negative number");
  }

  if (errors.length > 0) {
    throw new Error(`Validation Error: ${errors.join(", ")}`);
  }
}

// ACID COMPLIANT TRANSACTIONS FOR CORE DATA
// 1. Transactional Create User + Auto Audit Log
export async function dbCreateUserTx(db: any, payload: any) {
  validateUserPayload(payload);

  const userRef = db.collection("users").doc(payload.uid);
  const auditLogRef = db.collection("logs").doc(`audit_user_create_${payload.uid}`);

  await db.runTransaction(async (transaction: any) => {
    const userDoc = await transaction.get(userRef);
    if (userDoc.exists) {
      throw new Error(`ACID Error: User document with UID "${payload.uid}" already exists`);
    }

    const userData = {
      uid: payload.uid,
      email: payload.email,
      displayName: payload.displayName || "Autonomous Singularity Agent",
      photoURL: payload.photoURL || "",
      role: payload.role || "L1-BASIC",
      clearanceLevel: payload.clearanceLevel || 1,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };

    // Atomically create user profile document
    transaction.set(userRef, userData);

    // Atomically link transaction audit log
    transaction.set(auditLogRef, {
      message: `USER_PROVISION_ACID_TX: Atomically registered user profile for UID: ${payload.uid}`,
      level: "SUCCESS",
      timestamp: FieldValue.serverTimestamp(),
      userId: payload.uid,
      context: { email: payload.email, displayName: userData.displayName }
    });
  });

  // Fetch the created state to return to client & broadcast in real-time
  const savedDoc = await userRef.get();
  const savedData = { id: savedDoc.id, ...savedDoc.data() };

  // Broadcast live CRUD event to all connected subscriber clients
  publishToChannel("users_stream", { action: "create", data: savedData });
  publishToChannel("logs_stream", {
    message: `ACID Transaction: User created atomically: ${payload.uid}`,
    level: "SUCCESS"
  });

  return savedData;
}

// 2. Transactional Update User + Update Sub-state Atomically
export async function dbUpdateUserTx(db: any, uid: string, payload: any) {
  validateUserPayload(payload, true);

  const userRef = db.collection("users").doc(uid);
  const auditLogRef = db.collection("logs").doc(`audit_user_update_${uid}_${Date.now()}`);

  await db.runTransaction(async (transaction: any) => {
    const userDoc = await transaction.get(userRef);
    if (!userDoc.exists) {
      throw new Error(`ACID Error: User document with UID "${uid}" does not exist`);
    }

    const currentData = userDoc.data();
    const updatedData = {
      ...payload,
      updatedAt: FieldValue.serverTimestamp()
    };

    // Atomically run the update operation
    transaction.update(userRef, updatedData);

    // Write audit trail atomically (all-or-nothing schema guarantee)
    transaction.set(auditLogRef, {
      message: `USER_UPDATE_ACID_TX: Updated user settings for UID: ${uid}`,
      level: "INFO",
      timestamp: FieldValue.serverTimestamp(),
      userId: uid,
      context: { previous: currentData, updated: updatedData }
    });
  });

  const updatedDoc = await userRef.get();
  const updatedResult = { id: updatedDoc.id, ...updatedDoc.data() };

  // Broadcast modified state in real-time to standard subscription channels
  publishToChannel("users_stream", { action: "update", data: updatedResult });
  publishToChannel("logs_stream", {
    message: `ACID Transaction: User ${uid} updated in isolated transaction`,
    level: "INFO"
  });

  return updatedResult;
}

// 3. Transactional Delete User + Cleanup Sub-Collections Atomically
export async function dbDeleteUserTx(db: any, uid: string) {
  const userRef = db.collection("users").doc(uid);
  const notifRef = db.collection("notifications").doc(uid);
  const auditLogRef = db.collection("logs").doc(`audit_user_delete_${uid}_${Date.now()}`);

  await db.runTransaction(async (transaction: any) => {
    const userDoc = await transaction.get(userRef);
    if (!userDoc.exists) {
      throw new Error(`ACID Error: User profile "${uid}" cannot be deleted as it does not exist`);
    }

    // Atomic wipeout of primary user entity and secondary notification configurations
    transaction.delete(userRef);
    transaction.delete(notifRef);

    // Atomic security audit log record commit
    transaction.set(auditLogRef, {
      message: `USER_ERASURE_ACID_TX: Decoupled and fully purged user configuration, uid: ${uid}`,
      level: "WARNING",
      timestamp: FieldValue.serverTimestamp(),
      userId: uid
    });
  });

  // Broadcast deletion action on websocket channels
  publishToChannel("users_stream", { action: "delete", uid });
  publishToChannel("logs_stream", {
    message: `ACID Transaction: User profile and dependent records fully purged for uid: ${uid}`,
    level: "WARNING"
  });

  return { success: true, uid };
}

// 4. Transactional Create/Update Infrastructure Sector + global sync
export async function dbSetInfrastructureSectorTx(db: any, sectorId: string, payload: any) {
  validateSectorPayload(payload, true);

  const sectorRef = db.collection("infrastructure").doc(sectorId);
  const auditLogRef = db.collection("logs").doc(`audit_infra_${sectorId}_${Date.now()}`);

  await db.runTransaction(async (transaction: any) => {
    const sectorDoc = await transaction.get(sectorRef);
    const existingData = sectorDoc.exists ? sectorDoc.data() : {};

    const baseData = {
      name: payload.name || existingData.name || sectorId,
      status: payload.status || existingData.status || "STABLE",
      load_pct: payload.load_pct !== undefined ? payload.load_pct : (existingData.load_pct !== undefined ? existingData.load_pct : 0.5),
      efficiency: payload.efficiency !== undefined ? payload.efficiency : (existingData.efficiency !== undefined ? existingData.efficiency : 0.95),
      nodes_active: payload.nodes_active !== undefined ? payload.nodes_active : (existingData.nodes_active !== undefined ? existingData.nodes_active : 1000),
      last_optimization: FieldValue.serverTimestamp()
    };

    // Atomically set sector profile configuration
    transaction.set(sectorRef, baseData, { merge: true });

    // Atomically record audit transaction logs
    transaction.set(auditLogRef, {
      message: `INFRASTRUCTURE_UPDATE_ACID_TX: Reconfigured ontology metrics for sector: ${sectorId}`,
      level: sectorDoc.exists ? "INFO" : "SUCCESS",
      timestamp: FieldValue.serverTimestamp(),
      context: { previous: existingData, updated: baseData }
    });
  });

  const savedDoc = await sectorRef.get();
  const updatedSector = { id: savedDoc.id, ...savedDoc.data() };

  // Broadcast modified infrastructure state in real-time
  publishToChannel("infrastructure_stream", { action: "update", data: updatedSector });
  
  return updatedSector;
}

// 5. Transactional Delete Infrastructure Sector
export async function dbDeleteInfrastructureSectorTx(db: any, sectorId: string) {
  const sectorRef = db.collection("infrastructure").doc(sectorId);
  const auditLogRef = db.collection("logs").doc(`audit_infra_delete_${sectorId}_${Date.now()}`);

  await db.runTransaction(async (transaction: any) => {
    const sectorDoc = await transaction.get(sectorRef);
    if (!sectorDoc.exists) {
      throw new Error(`ACID Error: Sector "${sectorId}" cannot be deleted as it does not exist`);
    }

    transaction.delete(sectorRef);

    transaction.set(auditLogRef, {
      message: `INFRASTRUCTURE_DELETE_ACID_TX: Purged infrastructure sector: ${sectorId}`,
      level: "WARNING",
      timestamp: FieldValue.serverTimestamp(),
      context: { deletedSector: sectorDoc.data() }
    });
  });

  publishToChannel("infrastructure_stream", { action: "delete", id: sectorId });
  
  return { success: true, id: sectorId };
}
