import { createClient, RedisClientType } from 'redis';

let redisClient: RedisClientType | null = null;

export async function getRedisClient(): Promise<RedisClientType> {
  if (!redisClient) {
    // Falls back to provided Nexus Aeternum cloud credentials if env vars are missing
    const host = process.env.REDIS_HOST || 'redis-13631.c1.us-central1-2.gce.cloud.redislabs.com';
    const port = process.env.REDIS_PORT || '13631';
    const password = process.env.REDIS_PASSWORD || 'il0NMawy0L6VST82GSg0Ncv3yAzkYQc5';
    const username = process.env.REDIS_USERNAME || 'default';

    // Prioritize REDIS_URL if available
    const url = process.env.REDIS_URL || `redis://${username}:${password}@${host}:${port}`;

    redisClient = createClient({ url });

    redisClient.on('error', (err) => console.error('Redis Client Error', err));

    await redisClient.connect();
    console.log('Connected to Redis successfully');
  }
  return redisClient;
}

export async function closeRedisClient() {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
  }
}
