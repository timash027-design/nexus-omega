import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/html");
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>NEXUS SOIC / SOPI -- REST API Matrix Documentation</title>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800;900&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
      <style>
        :root {
          --bg-color: #05070a;
          --panel-bg: #090e14;
          --border-color: rgba(255, 255, 255, 0.08);
          --accent-blue: #00f0ff;
          --accent-green: #34d399;
          --accent-purple: #a855f7;
          --accent-orange: #f59e0b;
          --text-primary: #f3f4f6;
          --text-secondary: #9ca3af;
        }

        body {
          margin: 0;
          padding: 0;
          background-color: var(--bg-color);
          color: var(--text-primary);
          font-family: "Inter", sans-serif;
          line-height: 1.6;
        }

        header {
          border-bottom: 1px solid var(--border-color);
          background-color: var(--panel-bg);
          padding: 2rem;
          text-align: center;
        }

        header h1 {
          margin: 0;
          font-size: 2.2rem;
          font-weight: 900;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent-blue);
          text-shadow: 0 0 20px rgba(0, 240, 255, 0.2);
        }

        header p {
          margin: 0.5rem 0 0 0;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.8rem;
          color: var(--text-secondary);
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 1.5rem;
        }

        .section-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          font-family: "JetBrains Mono", monospace;
          border-left: 3px solid var(--accent-blue);
          padding-left: 1rem;
        }

        .category-title {
          font-size: 1.25rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--text-primary);
          margin-top: 3rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .route-card {
          background-color: var(--panel-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          margin: 1.5rem 0;
          overflow: hidden;
          transition: border-color 0.2s;
        }

        .route-card:hover {
          border-color: rgba(0, 240, 255, 0.3);
        }

        .route-header {
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          background-color: rgba(255, 255, 255, 0.02);
          border-bottom: 1px solid var(--border-color);
        }

        .method {
          font-family: "JetBrains Mono", monospace;
          font-weight: 900;
          font-size: 0.85rem;
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          text-transform: uppercase;
          min-width: 60px;
          text-align: center;
        }

        .method.GET { background-color: rgba(52, 211, 153, 0.15); color: var(--accent-green); }
        .method.POST { background-color: rgba(0, 240, 255, 0.15); color: var(--accent-blue); }
        .method.PUT { background-color: rgba(245, 158, 11, 0.15); color: var(--accent-orange); }
        .method.DELETE { background-color: rgba(239, 68, 68, 0.15); color: #ef4444; }

        .path {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-left: auto;
        }

        .auth-badge {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.7rem;
          text-transform: uppercase;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          background-color: rgba(168, 85, 247, 0.15);
          color: var(--accent-purple);
          border: 1px solid rgba(168, 85, 247, 0.3);
        }

        .route-details {
          padding: 1.5rem;
          background-color: rgba(0, 0, 0, 0.2);
        }

        h4 {
          margin: 1.5rem 0 0.5rem 0;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }

        h4:first-child { margin-top: 0; }

        pre {
          background-color: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 1rem;
          color: #10b981;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.85rem;
          overflow-x: auto;
          margin: 0;
        }

        .status-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 0.5rem;
        }

        .status-table th, .status-table td {
          text-align: left;
          padding: 0.6rem 1rem;
          font-size: 0.85rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .status-table th {
          font-family: "JetBrains Mono", monospace;
          color: var(--text-secondary);
          font-weight: normal;
        }

        .status-code {
          font-family: "JetBrains Mono", monospace;
          font-weight: 700;
        }

        .status-code.ok { color: var(--accent-green); }
        .status-code.bad { color: #f87171; }
      </style>
    </head>
    <body>
      <header>
        <h1>Nexus SOIC Command Endpoints</h1>
        <p>RESTful Protocol Layer & API Documentation v2.0</p>
      </header>
      <main>
        <div className="section-desc">
          SECURITY_LEVEL: PROTOCOL L7 SYNC ENGAGED
          <br>This documentation lists all active REST request patterns and parameters of the SOIC 2.0 system.
        </div>

        <!-- 1. IDENTITY & AUTHENTICATION MATRICES -->
        <div className="category-title">
          <span>🛡️</span> Identity Synchronization & Custom Authentication Matrix
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method POST">POST</span>
            <span className="path">/api/v1/auth/register</span>
            <span className="description">Initialize user registration & trigger welcome email job</span>
          </div>
          <div className="route-details">
            <h4>Request Payload Blueprint</h4>
            <pre>{
  "name": "COMMANDER_X",
  "email": "identity@nexus.network",
  "password": "SecurePassword123"
}</pre>
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">201 Created</td><td>Identity profile atomically built and verified welcome_email task enqueued.</td></tr>
                <tr><td class="status-code bad">400 Bad Request</td><td>Missing arguments or pattern formatting violations.</td></tr>
                <tr><td class="status-code bad">409 Conflict</td><td>Email already registered under another matrix node.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method POST">POST</span>
            <span className="path">/api/v1/auth/verify-email</span>
            <span className="description">Submit verification token proof to unlock clearance</span>
          </div>
          <div className="route-details">
            <h4>Request Payload Blueprint</h4>
            <pre>{
  "token": "verification_token_string_here"
}</pre>
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">200 OK</td><td>Clearance unlocked. User can log in.</td></tr>
                <tr><td class="status-code bad">400 Bad Request</td><td>Missing verification token.</td></tr>
                <tr><td class="status-code bad">404 Not Found</td><td>Unrecognized or invalid token.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method POST">POST</span>
            <span className="path">/api/v1/auth/login</span>
            <span className="description">Synchronize cipher with bcrypt and generate session JWT token</span>
          </div>
          <div className="route-details">
            <h4>Request Payload Blueprint</h4>
            <pre>{
  "email": "identity@nexus.network",
  "password": "SecurePassword123"
}</pre>
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">200 OK</td><td>Exchange validated. Secure JWT session token emitted.</td></tr>
                <tr><td class="status-code bad">401 Unauthorized</td><td>Incorrect password cipher or email coordinates.</td></tr>
                <tr><td class="status-code bad">403 Forbidden</td><td>Identity verification pending. Check your welcome email.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method POST">POST</span>
            <span className="path">/api/v1/auth/forgot-password</span>
            <span className="description">Emit security recovery. Dispatch recovery job</span>
          </div>
          <div className="route-details">
            <h4>Request Payload Blueprint</h4>
            <pre>{
  "email": "identity@nexus.network"
}</pre>
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">200 OK</td><td>Emitted password_reset task and logged simulation link securely.</td></tr>
                <tr><td class="status-code bad">404 Not Found</td><td>Email address coordinates unrecognized by database cluster.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method POST">POST</span>
            <span className="path">/api/v1/auth/reset-password</span>
            <span className="description">Apply recovery key to register new password cipher</span>
          </div>
          <div className="route-details">
            <h4>Request Payload Blueprint</h4>
            <pre>{
  "token": "reset_token_string_here",
  "newPassword": "NewSecurePassword456"
}</pre>
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">200 OK</td><td>Authentication values flushed. Password rotated under bcrypt.</td></tr>
                <tr><td class="status-code bad">410 Gone</td><td>Reset window closed (expires in 15 minutes). Initiate new request.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method GET">GET</span>
            <span className="path">/api/v1/auth/profile</span>
            <span className="auth-badge">PROTECTED</span>
            <span className="description">Retrieve authorized operator profile metadata</span>
          </div>
          <div className="route-details">
            <h4>Header Requirement</h4>
            <pre>Authorization: Bearer &lt;JWT_TOKEN&gt;</pre>
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">200 OK</td><td>Secure token verified. Profile object parsed without ciphers.</td></tr>
                <tr><td class="status-code bad">401 Unauthorized</td><td>Access blocked. Bearer authorization token invalid or missing.</td></tr>
              </tbody>
            </table>
          </div>
        </div>


        <!-- 2. SYSTEM BACKGROUND JOBS ENGINE -->
        <div className="category-title">
          <span>⚙️</span> Parallel Background Job Queue & Task Manager
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method GET">GET</span>
            <span className="path">/api/v1/jobs</span>
            <span className="auth-badge">PROTECTED</span>
            <span className="description">Get current queued and completed task logs</span>
          </div>
          <div className="route-details">
            <h4>Expected Outcomes</h4>
            <table class="status-table">
              <thead>
                <tr><th>HTTP Status</th><th>Constraint Description</th></tr>
              </thead>
              <tbody>
                <tr><td class="status-code ok">200 OK</td><td>Returns historical array of enqueued, completed, failed or active background tasks.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method GET">GET</span>
            <span className="path">/api/v1/jobs/stats</span>
            <span className="auth-badge">PROTECTED</span>
            <span className="description">Aggregated metrics on parallel worker loops</span>
          </div>
        </div>

        <div className="route-card">
          <div className="route-header">
            <span className="method POST">POST</span>
            <span className="path">/api/v1/jobs/cleanup</span>
            <span className="auth-badge">PROTECTED</span>
            <span className="description">Manually force executing logs and jobs database cleanup</span>
          </div>
        </div>

      </main>
    </body>
    </html>
  `);
});

export default router;
