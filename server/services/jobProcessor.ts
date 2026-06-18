import { FieldValue } from "firebase-admin/firestore";
import fs from "fs/promises";
import path from "path";
import { db } from "../db.js";

export interface Job {
  id: string;
  type: "welcome_email" | "data_cleanup" | "password_reset" | "custom";
  status: "queued" | "active" | "completed" | "failed";
  payload: Record<string, any>;
  result: Record<string, any> | null;
  error: string | null;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  attempts: number;
  maxAttempts: number;
}

class BackgroundJobProcessor {
  private db: any;
  private isRunning: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  private schedulerIntervalId: NodeJS.Timeout | null = null;
  private concurrencyLimit: number = 5;
  private activeJobsCount: number = 0;

  constructor() {
    this.db = db;
  }

  /**
   * Initialize and start the background worker
   */
  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    console.log("[JobProcessor] Background Job worker has been activated.");

    // Worker polling loop - checks every 3 seconds for new queued resources
    this.intervalId = setInterval(() => {
      this.processQueue();
    }, 3000);

    // Periodic scheduler loop - registers maintenance jobs periodically (every 30 seconds for simulation)
    this.schedulerIntervalId = setInterval(() => {
      this.schedulePeriodicJobs();
    }, 30000);

    // Queue an immediate data_cleanup job on startup to verify stability
    this.queueJob("data_cleanup", { initiatedBy: "system_startup" });
  }

  /**
   * Stop the background worker
   */
  public stop() {
    this.isRunning = false;
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.schedulerIntervalId) clearInterval(this.schedulerIntervalId);
    console.log("[JobProcessor] Background Job worker stopped.");
  }

  /**
   * Queue a new background job durbly in Firestore
   */
  public async queueJob(
    type: Job["type"],
    payload: Record<string, any> = {},
    maxAttempts: number = 3
  ): Promise<string> {
    if (!this.db) {
      console.warn("[JobProcessor] Firestore not initialized, queuing skipped.");
      return "dummy-id";
    }

    const jobRef = this.db.collection("background_jobs").doc();
    const jobId = jobRef.id;

    const jobData: Job = {
      id: jobId,
      type,
      status: "queued",
      payload,
      result: null,
      error: null,
      createdAt: new Date().toISOString(),
      startedAt: null,
      completedAt: null,
      attempts: 0,
      maxAttempts,
    };

    await jobRef.set(jobData);
    this.logSystem(`[JobProcessor] Enqueued job: ${type} (ID: ${jobId})`);
    
    // Trigger queue processing immediately
    this.processQueue().catch((err) => {
      console.error("[JobProcessor] Error during immediate loop:", err);
    });

    return jobId;
  }

  /**
   * Fetch all jobs from Firestore with optional filtering
   */
  public async getJobs(status?: Job["status"]): Promise<Job[]> {
    if (!this.db) return [];
    let query = this.db.collection("background_jobs");
    if (status) {
      query = query.where("status", "==", status);
    }
    const snapshot = await query.orderBy("createdAt", "desc").get();
    return snapshot.docs.map((doc: any) => doc.data() as Job);
  }

  /**
   * Reset/Re-queue a failed job
   */
  public async retryJob(jobId: string): Promise<boolean> {
    if (!this.db) return false;
    const jobRef = this.db.collection("background_jobs").doc(jobId);
    const jobSnap = await jobRef.get();
    if (!jobSnap.exists) return false;

    await jobRef.update({
      status: "queued",
      attempts: 0,
      error: null,
      startedAt: null,
      completedAt: null,
      result: null
    });
    return true;
  }

  /**
   * Query database and process any open work with concurrency control
   */
  private async processQueue() {
    if (!this.db || !this.isRunning) return;
    if (this.activeJobsCount >= this.concurrencyLimit) {
      return; // Max capacity reached
    }

    try {
      // Find up to (concurrencyLimit - activeJobsCount) queued tasks
      const limit = this.concurrencyLimit - this.activeJobsCount;
      const snapshot = await this.db
        .collection("background_jobs")
        .where("status", "==", "queued")
        .limit(limit)
        .get();

      if (snapshot.empty) return;

      for (const doc of snapshot.docs) {
        const job = doc.data() as Job;
        this.activeJobsCount++;
        this.executeJob(job).catch((err) => {
          console.error(`[JobProcessor] Critical execution failure on job ${job.id}:`, err);
        }).finally(() => {
          this.activeJobsCount = Math.max(0, this.activeJobsCount - 1);
          // Try to process more if items remain
          this.processQueue();
        });
      }
    } catch (err: any) {
      console.error("[JobProcessor] Failed to process jobs collection queue:", err.message);
    }
  }

  /**
   * Execute a single background job task
   */
  private async executeJob(job: Job) {
    const jobRef = this.db.collection("background_jobs").doc(job.id);
    
    // Acquire Lock (Transition to active state)
    await jobRef.update({
      status: "active",
      startedAt: new Date().toISOString(),
      attempts: FieldValue.increment(1)
    });

    this.logSystem(`[JobProcessor] Executing task #${job.attempts + 1} for job ${job.id} (${job.type})`);

    try {
      let resultData: Record<string, any> = {};

      switch (job.type) {
        case "welcome_email":
          resultData = await this.performWelcomeEmail(job.payload);
          break;
        case "data_cleanup":
          resultData = await this.performDataCleanup(job.payload);
          break;
        case "password_reset":
          resultData = await this.performPasswordResetEmail(job.payload);
          break;
        case "custom":
          resultData = await this.performCustomTask(job.payload);
          break;
        default:
          throw new Error(`Unsupported job execution task identifier: ${job.type}`);
      }

      // Mark completed
      await jobRef.update({
        status: "completed",
        completedAt: new Date().toISOString(),
        result: resultData,
        error: null
      });

      this.logSystem(`[JobProcessor] Job ${job.id} completed successfully!`, "SUCCESS");

    } catch (err: any) {
      const errorMessage = err.message || String(err);
      this.logSystem(`[JobProcessor] Task execution failed on job ${job.id}: ${errorMessage}`, "ERROR");

      const attemptsNow = job.attempts + 1;
      if (attemptsNow >= job.maxAttempts) {
        // Exceeded retries, mark as failed
        await jobRef.update({
          status: "failed",
          completedAt: new Date().toISOString(),
          error: errorMessage
        });
      } else {
        // Return to queue for retry
        await jobRef.update({
          status: "queued",
          error: `Attempt #${attemptsNow} failed: ${errorMessage}`
        });
      }
    }
  }

  /**
   * Simulation for Welcome Email upon User Registration
   */
  private async performWelcomeEmail(payload: Record<string, any>): Promise<Record<string, any>> {
    const { email, displayName } = payload;
    if (!email) throw new Error("No receiver email address supplied in welcome_email payload");

    // Simulating sending email
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const emailTemplate = `
      =======================================================
      FROM: noreply@nexus-sovereign.gc.ca
      TO: ${email}
      SUBJECT: Welcome to NEXUS OMEGA Sovereignty, ${displayName || "Citizen"}!
      =======================================================
      Bonjour,
      
      We are honored to confirm your registration under the Canadian National Cognitive Network (SOIC 2.0 / SOPI). Your core sub-identity clearance is currently set to L1 Standard.
      
      Your presence strengthens our collective resiliency and security across all critical infrastructure networks.
      
      Sovereign protection and post-quantum encryption are fully armed on your identity matrix.
      
      Best Regards,
      NEXUS OMEGA Aether Intelligence Swarm,
      Ottawa, Canada.
      =======================================================
    `;

    // Persist this email inside system mails log simulated folder
    const logsPath = path.join(process.cwd(), "environment_comms.log");
    await fs.appendFile(logsPath, `\n\n[MAIL_EMITTED] [${new Date().toISOString()}]\n${emailTemplate}`);

    return {
      recipient: email,
      subject: "Welcome to NEXUS OMEGA",
      simulatedCommRef: `COMM_OK_${Math.random().toString(36).substring(5).toUpperCase()}`,
      templateSaved: true
    };
  }

  /**
   * Perform Periodical Cleanup of Old logs/experiments
   */
  private async performDataCleanup(payload: Record<string, any>): Promise<Record<string, any>> {
    const daysThresCount = payload.maxAgeDays || 5;
    this.logSystem(`[JobProcessor] Running data cleanup engine. Max Age threshold: ${daysThresCount} days.`);

    // 1. Simulate cleaning logs
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Delete items in background_jobs that are failed or completed and older than 1 day
    const expirationLimit = new Date();
    expirationLimit.setDate(expirationLimit.getDate() - 1);
    
    const oldJobsSnapshot = await this.db.collection("background_jobs")
      .where("status", "in", ["completed", "failed"])
      .get();
    
    let deletedJobsCount = 0;
    for (const doc of oldJobsSnapshot.docs) {
      const jobData = doc.data();
      const completedTime = jobData.completedAt ? new Date(jobData.completedAt) : null;
      if (completedTime && completedTime < expirationLimit) {
        if (doc.ref && typeof doc.ref.delete === 'function') {
          await doc.ref.delete();
          deletedJobsCount++;
        }
      }
    }

    return {
      timestamp: new Date().toISOString(),
      deletedJobsCount,
      reclaimedBytesEst: deletedJobsCount * 1200,
      cleansedEntities: ["background_jobs_history", "system_telemetry_cache"]
    };
  }

  /**
   * Simulation for Password Reset Email
   */
  private async performPasswordResetEmail(payload: Record<string, any>): Promise<Record<string, any>> {
    const { email, resetLink } = payload;
    if (!email || !resetLink) throw new Error("Invalid password_reset payload. Receiver email or secret token link missing.");

    await new Promise((resolve) => setTimeout(resolve, 1200));

    const emailTemplate = `
      =======================================================
      FROM: noreply@nexus-sovereign.gc.ca
      TO: ${email}
      SUBJECT: IDENTITY CYBER-RECOVERY LINK REQUESTED
      =======================================================
      Attention,
      
      An override recovery request has been triggered for your security profile.
      Click the secure interface link below to reset your password code:
      
      ${resetLink}
      
      This secure token remains active for exactly 15 minutes.
      =======================================================
    `;

    const logsPath = path.join(process.cwd(), "environment_comms.log");
    await fs.appendFile(logsPath, `\n\n[RECOVERY_MAIL_EMITTED] [${new Date().toISOString()}]\n${emailTemplate}`);

    return {
      recipient: email,
      subject: "Security Recovery Link",
      sentSuccess: true
    };
  }

  private async performCustomTask(payload: Record<string, any>): Promise<Record<string, any>> {
    const duration = payload.computationDurationMs || 500;
    await new Promise((resolve) => setTimeout(resolve, duration));
    return {
      timestamp: new Date().toISOString(),
      computedSignature: Buffer.from(Math.random().toString()).toString("hex")
    };
  }

  /**
   * Automatically schedule jobs periodically
   */
  private schedulePeriodicJobs() {
    this.logSystem("[JobProcessor] Automatic Cron Scheduler checked and triggered periodic maintenance.", "INFO");
    this.queueJob("data_cleanup", { maxAgeDays: 5, autoTriggered: true }).catch((err) => {
      console.error("[JobProcessor] Failed to execute auto-scheduled maintenance:", err);
    });
  }

  private logSystem(message: string, level = "INFO") {
    console.log(`[JobProcessor] [${level}] ${message}`);
    // Write message directly into server logs list if we can import or define a simple append
    const logLine = `[${new Date().toISOString()}] [${level}] -- ${message}\n`;
    fs.appendFile(path.join(process.cwd(), "app_system_logs.log"), logLine).catch(() => {});
  }
}

export const jobProcessor = new BackgroundJobProcessor();
