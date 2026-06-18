# Sovereign DevOps Pipeline Specification

Operating Environment: **Strict Containerized Sandbox**
System Ingress: **Standard Port 3000 mapping to Cloud Run Service**
Target Databases: **Google Cloud Firestore (default)**

## Execution Stages & Gates

This pipeline specifies the sequence of automated gates executed upon every commit push to our version control system (Git):

```
                       [COMMIT SIGNAL]
                              │
                              ▼
                     ┌──────────────────┐
                     │  LINT-ANALYZER   │  (tsc --noEmit & eslint)
                     └────────┬─────────┘
                              │  Passed?
                              ▼
                     ┌──────────────────┐
                     │    TEST-SUITE    │  (Vitest & REST HTTP Assertions)
                     └────────┬─────────┘
                              │  Passed?
                              ▼
                     ┌──────────────────┐
                     │ COMPILER-BUNDLE  │  (Vite React SPA & esbuild backend)
                     └────────┬─────────┘
                              │  Passed?
                              ▼
                     ┌──────────────────┐
                     │   CONTAINERIZE   │  (Docker Image & layer cache hashing)
                     └────────┬─────────┘
                              │  Passed?
                              ▼
                     ┌──────────────────┐
                     │  CLOUD-RUN-PROD  │  (Managed Server on port 3000)
                     └──────────────────┘
```

---

## Technical Definition

### 1. Code Quality Assurance (LINT)
Verify type safety using strict declaration rules, ensuring no orphaned writes or raw unhandled values escape the boundary constraints.
* Command: `npm run lint`

### 2. Integration & Unit Diagnostics (TEST)
Run test assertions over API endpoints (`/api/v1/*`), encryption keys, verification hashes, and React UI layout states.
* Command: `npx vitest run --coverage`

### 3. Progressive Build & Cache (BUILD)
Bundle frontend assets with Vite CSS and pack the Express server middleware via an esbuild pipeline target into `dist/server.cjs`.
* Command: `npm run build`

### 4. Container Ingress Topology (DOCKER)
Generate minimal Scratch/Alpine container definitions with zero-trust posture, preparing Docker containers for multi-region ingress deployments.
* Host Port target: `3000` (Strictly enforced router)
