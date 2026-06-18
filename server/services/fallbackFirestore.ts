import * as fs from "fs";
import * as path from "path";

const FB_FILE = path.join(process.cwd(), "fallback_db.json");

interface DbStore {
  [collection: string]: {
    [docId: string]: any;
  };
}

let store: DbStore = {};

function loadStore() {
  try {
    if (fs.existsSync(FB_FILE)) {
      store = JSON.parse(fs.readFileSync(FB_FILE, "utf8"));
    } else {
      store = {};
    }
  } catch (e) {
    store = {};
  }
}

function saveStore() {
  try {
    fs.writeFileSync(FB_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch (e) {
    console.error("Failed to commit fallback DB to disk:", e);
  }
}

function seedInitialData() {
  loadStore();
  
  if (!store["infrastructure"] || Object.keys(store["infrastructure"]).length === 0) {
    store["infrastructure"] = {
      "water": { id: "water", name: "WATER", status: "OPTIMAL", load_pct: 12, efficiency: 98.4, nodes_active: 89, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "food": { id: "food", name: "FOOD", status: "STABLE", load_pct: 34, efficiency: 94.2, nodes_active: 142, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "energy": { id: "energy", name: "ENERGY", status: "OPTIMAL", load_pct: 48, efficiency: 97.5, nodes_active: 320, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "transport": { id: "transport", name: "TRANSPORT", status: "STABLE", load_pct: 55, efficiency: 91.8, nodes_active: 215, anomalies_detected: 1, last_optimization: new Date().toISOString() },
      "health": { id: "health", name: "HEALTH", status: "OPTIMAL", load_pct: 22, efficiency: 99.1, nodes_active: 110, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "finance": { id: "finance", name: "FINANCE", status: "OPTIMAL", load_pct: 62, efficiency: 98.9, nodes_active: 180, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "government": { id: "government", name: "GOVERNMENT", status: "STABLE", load_pct: 15, efficiency: 95.0, nodes_active: 74, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "it": { id: "it", name: "IT", status: "OPTIMAL", load_pct: 71, efficiency: 99.7, nodes_active: 512, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "security": { id: "security", name: "SECURITY", status: "OPTIMAL", load_pct: 9, efficiency: 99.9, nodes_active: 45, anomalies_detected: 0, last_optimization: new Date().toISOString() },
      "manufacturing": { id: "manufacturing", name: "MANUFACTURING", status: "STABLE", load_pct: 42, efficiency: 93.6, nodes_active: 198, anomalies_detected: 0, last_optimization: new Date().toISOString() }
    };
  }

  if (!store["discoveries"] || Object.keys(store["discoveries"]).length === 0) {
    store["discoveries"] = {
      "disc_1": { id: "disc_1", title: "Quantum Neural Resonance", description: "Mapping topological properties of high-dimensional neural states in large transformer structures.", createdAt: new Date().toISOString() },
      "disc_2": { id: "disc_2", title: "Autonomic Edge Rebalancing", description: "Adaptive workload routing over dynamic multi-region network architectures under sudden sector load spikes.", createdAt: new Date().toISOString() }
    };
  }

  if (!store["experiments"] || Object.keys(store["experiments"]).length === 0) {
    store["experiments"] = {
      "exp_1": { id: "exp_1", discoveryId: "disc_1", hyperparameters: { learningRate: 0.0003, contextWindow: 8192 }, score: 0.942, createdAt: new Date().toISOString(), architecture_id: "qnr-v1" },
      "exp_2": { id: "exp_2", discoveryId: "disc_2", hyperparameters: { meshNodes: 12, rebalanceIntervalMs: 60000 }, score: 0.981, createdAt: new Date().toISOString(), architecture_id: "aer-mesh" }
    };
  }

  const collections = ["users", "authenticated_users", "background_jobs", "memories", "orches_tasks", "orches_agents", "seacm_learning_history", "logs", "notifications", "nexus_states"];
  for (const c of collections) {
    if (!store[c]) {
      store[c] = {};
    }
  }

  saveStore();
}

export class FallbackDocumentSnapshot {
  id: string;
  exists: boolean;
  private _data: any;

  constructor(id: string, exists: boolean, data: any) {
    this.id = id;
    this.exists = exists;
    this._data = data ? JSON.parse(JSON.stringify(data)) : undefined;
  }

  data() {
    return this._data;
  }

  get(field: string) {
    return this._data ? this._data[field] : undefined;
  }
}

export class FallbackQuerySnapshot {
  docs: FallbackDocumentSnapshot[];
  size: number;

  constructor(docs: FallbackDocumentSnapshot[]) {
    this.docs = docs;
    this.size = docs.length;
  }

  forEach(callback: (doc: FallbackDocumentSnapshot) => void) {
    this.docs.forEach(callback);
  }
}

export class FallbackDocumentReference {
  id: string;
  private _collectionPath: string;

  constructor(collectionPath: string, id: string) {
    this._collectionPath = collectionPath;
    this.id = id;
  }

  async get() {
    loadStore();
    const col = store[this._collectionPath];
    if (col && col[this.id]) {
      return new FallbackDocumentSnapshot(this.id, true, col[this.id]);
    }
    return new FallbackDocumentSnapshot(this.id, false, undefined);
  }

  async set(data: any, options?: { merge?: boolean }) {
    loadStore();
    if (!store[this._collectionPath]) {
      store[this._collectionPath] = {};
    }
    const existing = store[this._collectionPath][this.id] || {};
    let finalData = { ...data };
    if (options?.merge) {
      finalData = { ...existing, ...data };
    }
    finalData.id = this.id;
    store[this._collectionPath][this.id] = finalData;
    saveStore();
    return { writeTime: new Date() };
  }

  async update(data: any) {
    loadStore();
    if (!store[this._collectionPath] || !store[this._collectionPath][this.id]) {
      throw new Error(`Document ${this._collectionPath}/${this.id} does not exist to update.`);
    }
    store[this._collectionPath][this.id] = {
      ...store[this._collectionPath][this.id],
      ...data,
      id: this.id
    };
    saveStore();
    return { writeTime: new Date() };
  }

  async delete() {
    loadStore();
    if (store[this._collectionPath]) {
      delete store[this._collectionPath][this.id];
      saveStore();
    }
  }
}

export class FallbackQuery {
  protected _collectionPath: string;
  protected _wheres: { field: string; op: string; val: any }[] = [];
  protected _orders: { field: string; dir: "asc" | "desc" }[] = [];
  protected _limitVal?: number;

  constructor(collectionPath: string) {
    this._collectionPath = collectionPath;
  }

  where(field: string, op: string, val: any) {
    const q = new FallbackQuery(this._collectionPath);
    q._wheres = [...this._wheres, { field, op, val }];
    q._orders = [...this._orders];
    q._limitVal = this._limitVal;
    return q;
  }

  orderBy(field: string, dir: "asc" | "desc" = "asc") {
    const q = new FallbackQuery(this._collectionPath);
    q._wheres = [...this._wheres];
    q._orders = [...this._orders, { field, dir }];
    q._limitVal = this._limitVal;
    return q;
  }

  limit(val: number) {
    const q = new FallbackQuery(this._collectionPath);
    q._wheres = [...this._wheres];
    q._orders = [...this._orders];
    q._limitVal = val;
    return q;
  }

  async get() {
    loadStore();
    const col = store[this._collectionPath] || {};
    let results = Object.keys(col).map(id => col[id]);

    for (const filter of this._wheres) {
      results = results.filter(item => {
        if (!item) return false;
        const itemVal = item[filter.field];
        switch (filter.op) {
          case "==": return itemVal === filter.val;
          case "!=": return itemVal !== filter.val;
          case ">": return itemVal > filter.val;
          case ">=": return itemVal >= filter.val;
          case "<": return itemVal < filter.val;
          case "<=": return itemVal <= filter.val;
          case "array-contains": return Array.isArray(itemVal) && itemVal.includes(filter.val);
          default: return true;
        }
      });
    }

    if (this._orders.length > 0) {
      results.sort((a, b) => {
        for (const order of this._orders) {
          const aVal = a[order.field];
          const bVal = b[order.field];
          if (aVal !== bVal) {
            if (aVal < bVal) return order.dir === "asc" ? -1 : 1;
            if (aVal > bVal) return order.dir === "asc" ? 1 : -1;
          }
        }
        return 0;
      });
    }

    if (this._limitVal !== undefined) {
      results = results.slice(0, this._limitVal);
    }

    const docSnaps = results.map(item => new FallbackDocumentSnapshot(item.id || "unknown", true, item));
    return new FallbackQuerySnapshot(docSnaps);
  }
}

export class FallbackCollectionReference extends FallbackQuery {
  constructor(collectionPath: string) {
    super(collectionPath);
  }

  doc(id?: string) {
    const docId = id || Math.random().toString(36).substring(2, 15);
    return new FallbackDocumentReference(this._collectionPath, docId);
  }

  async add(data: any) {
    const docId = Math.random().toString(36).substring(2, 15);
    const docRef = new FallbackDocumentReference(this._collectionPath, docId);
    await docRef.set(data);
    return docRef;
  }
}

export class FallbackFirestore {
  collection(name: string) {
    return new FallbackCollectionReference(name);
  }
}

seedInitialData();
export const fallbackDb = new FallbackFirestore();
