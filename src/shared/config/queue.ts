import { Queue } from "bullmq";
import { env } from "./env";

export const createQueue = (name: string): Queue | null => {
  if (!env.REDIS_URL) {
    return null;
  }

  const redis = new URL(env.REDIS_URL);

  return new Queue(name, {
    connection: {
      host: redis.hostname,
      port: Number(redis.port || 6379),
      password: redis.password || undefined
    }
  });
};
