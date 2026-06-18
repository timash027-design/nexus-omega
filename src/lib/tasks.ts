import { Queue, Worker, Job } from 'bullmq';
import { getRedisClient } from './redis';

const QUEUE_NAME = 'system_tasks';
let taskQueue: Queue | null = null;
let taskWorker: Worker | null = null;

export async function getTaskQueue() {
  if (!taskQueue) {
    try {
      // Falls back to provided Nexus Aeternum cloud credentials if env vars are missing
      taskQueue = new Queue(QUEUE_NAME, { connection: {
        host: process.env.REDIS_HOST || 'redis-13631.c1.us-central1-2.gce.cloud.redislabs.com',
        port: parseInt(process.env.REDIS_PORT || '13631'),
        password: process.env.REDIS_PASSWORD || 'il0NMawy0L6VST82GSg0Ncv3yAzkYQc5',
      }});
      
      console.log('Task Queue initialized');
    } catch (err) {
      console.error('Failed to initialize Task Queue (Redis required):', err);
      return null;
    }
  }
  return taskQueue;
}

export async function startWorker() {
  if (taskWorker) return;

  try {
    taskWorker = new Worker(QUEUE_NAME, async (job: Job) => {
      console.log(`Processing job ${job.id}: ${job.name}`);
      
      // Real task simulations based on user's request
      switch (job.name) {
        case 'SEND_EMAIL':
          await simulateEmail(job.data);
          break;
        case 'PROCESS_DATA_IMPORT':
          await simulateDataImport(job.data);
          break;
        case 'GENERATE_REPORT':
          await simulateReport(job.data);
          break;
        case 'COMPLEX_CALCULATION':
          await simulateCalculation(job.data);
          break;
        default:
          console.warn(`Unknown task type: ${job.name}`);
      }
      
      return { status: 'COMPLETED', timestamp: new Date().toISOString() };
    }, { connection: {
      host: process.env.REDIS_HOST || 'redis-13631.c1.us-central1-2.gce.cloud.redislabs.com',
      port: parseInt(process.env.REDIS_PORT || '13631'),
      password: process.env.REDIS_PASSWORD || 'il0NMawy0L6VST82GSg0Ncv3yAzkYQc5',
    }});

    taskWorker.on('completed', (job) => {
      console.log(`Job ${job.id} completed successfully`);
    });

    taskWorker.on('failed', (job, err) => {
      console.error(`Job ${job?.id} failed:`, err);
    });

    console.log('Task Worker started');
  } catch (err) {
    console.error('Failed to start Task Worker:', err);
  }
}

async function simulateEmail(data: any) {
  console.log('SIMULATING EMAIL DISPATCH TO:', data.to);
  await new Promise(r => setTimeout(r, 2000));
}

async function simulateDataImport(data: any) {
  console.log('SIMULATING DATA IMPORT:', data.fileName);
  await new Promise(r => setTimeout(r, 5000));
}

async function simulateReport(data: any) {
  console.log('SIMULATING REPORT GENERATION FOR:', data.user);
  await new Promise(r => setTimeout(r, 3000));
}

async function simulateCalculation(data: any) {
  console.log('SIMULATING COMPLEX CALCULATION...');
  await new Promise(r => setTimeout(r, 4000));
}
