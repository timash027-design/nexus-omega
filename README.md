# NEXUS AETERNUM — L10 Sandbox Architecture & Engine System

NEXUS AETERNUM is a high-performance, autonomous simulation suite. It models cyber-physical structures, energy grid telemetry, and self-optimizing code architectures in a strict **100% simulated, non-kinetic L10 sandbox**.

This metadata repository explores hyper-threaded coordination, neuro-symbolic logic compilers, and multi-agent system state graphs.

---

## 🏛️ System Architecture

The blueprint operates on a robust full-stack (React + Express + WebSocket) architecture designed for live telemetry updates and offline-first durability.

```
       [ Client Browser View (React + Tailwind CSS) ]
                            │
               WebSocket    │   HTTP REST API
               Streaming    ▼   (/api/*)
       [ Express Full-Stack Controller Engine (server.ts) ]
                            │
            ┌───────────────┼───────────────┐
            ▼               ▼               ▼
     [ Pub/Sub System ] [ db-ops ACID ] [ AREE Service ]
       (pubsub.ts)        (Firestore)    (areeService.ts)
                                            │
                               ┌────────────┴────────────┐
                               ▼                         ▼
                        [ Agent DAGs ]            [ Sandbox Tools ]
                        - Reasoning               - Tavily Grounding
                        - Coding                  - Playwright DOM
                        - Critic                  - SQLite Sandbox
                        - Refinement              - System Diagnostics
```

### 1. Presentation Layer (Vite + React 19)
- **Fluid Layout Animation**: Leverages `motion` for seamless, lag-free viewport state transitions and real-time visualization streams.
- **Component Anatomy**: Separated into dedicated interactive panes (Evolution metrics, Humanitarian Sentinels, Execution Sandbox, and AREE dashboards).
- **Global Typography**: Clean font pairings featuring **Space Grotesk** headings alongside **JetBrains Mono** monospace output.

### 2. Transport & Real-time Layer (WebSockets)
- **Websocket Bus (`pubsub.ts`)**: Manages continuous synchronization of system metrics, active agent logs, compiler status, and live event channels (`infrastructure_stream`, `logs_stream`, `aree_status_stream`).

### 3. Isolated Logic Service Layer
- **Incident Service (`incidentService.ts`)**: Monitors system events, evaluates anomalies, and schedules remedial actions.
- **AREE Core Engine (`areeService.ts`)**: Decoupled autonomous planner and tool runner executing sequential task steps (L7 Decomposer, C_X Executor, Formal Verifier).

---

## 🧠 AREE (Autonomous Reasoning & Execution Engine)

AREE is the cognitive core, responsible for processing user requests, planning multi-step logical graphs, executing actions using sandbox-connected tools, and verifying containment safety.

### 🔄 The Execution Lifecycle

Every task submitted to AREE triggers a strictly isolated, asynchronous execution loop:

```
[ User Query ] ──► (1. Planning DAG) ──► (2. Tools Execution) ──► (3. Safety Critique) ──► [ Synthesis Report ]
```

1. **Planning & Decomposing**: Decodes requests into serialized steps (`RESEARCH`, `CODING`, `CRITIC`) with clear task dependencies.
2. **Contextual Execution**: Resolves dependencies sequentially. Every agent utilizes sandbox-restricted helpers, logging step-by-step progress.
3. **Formal Critique**: Audits outputs using verification rules, scoring security compliance, and checking for external side effects.
4. **Synthesis**: Compiles final results, updating the persistent state and broadcasting completing status to UI clients.

---

## 🛠️ Sandbox-Connected Grounding Tools

The AREE service connects agents directly to real simulated sandbox operations:

*   **Tavily Search (`tavily_search`)**: Conducts internet-grounded queries. It queries real Gemini Search Grounding or falls back to simulated context buffers, citing domains and summarizing live telemetry parameters.
*   **Playwright Headless Browser (`playwright_browser`)**: Simulates Chromium automated operations. Crawls pages, parses selectors, structures DOM segments, and ensures compliance indices remain secure.
*   **SQLite Relational Sandbox (`sqlite_repl_sandbox`)**: Evaluates code statements against an active virtual SQL engine in memory. It tracks mock infrastructure databases and energy grids, allowing SQL execution with precise data rows returned inside the sandbox.
*   **System Diagnostics (`system_diagnostics`)**: Collects low-level telemetry, tracking memory allocations (`rss`, `heapTotal`, `heapUsed`), microsecond runtimes, and active WebSocket connection count.

---

## 🛡️ Sovereign Offline-First & Durability Protocols

NEXUS AETERNUM enforces absolute resilience. It behaves flawlessly even in poor connectivity or local environments through robust fallbacks:

### 1. Heuristic NLP Offline Planner
If the external Gemini connection fails (network timeout, invalid/lacking API Key), AREE transparently engages its **Lexical-NLP Heuristic Fallback Engine**. 
- Scans input keywords to identify specific operational scopes (Grid Optimization, Zero-Trust Hardening, Ontology Rebases).
- Deterministically schedules appropriate 3-stage plan AST structures.
- Feeds mock tool indices to step nodes, updating individual status ticks and generating complete resolution reports offline.

### 2. Database Failover Proxies
All Firebase/Firestore write transactions are enclosed in failover buffers. If database connections timeout, or custom Firestore rules block authentication states:
- Logs a system notification.
- Seamlessly mirrors states to an internal high-speed in-memory repository (`inMemoryTasks` and localized cache arrays).
- Serves normal REST API reads from the cache repository, allowing uninterrupted frontend execution.
- Prevents 500 crashes, preserving continuous UI rendering in an offline state.
