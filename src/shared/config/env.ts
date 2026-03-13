import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1),
  DB_SYNCHRONIZE: z
    .string()
    .optional()
    .transform((value) => value === "true"),
  DB_LOGGING: z
    .string()
    .optional()
    .transform((value) => value === "true"),
  JWT_SECRET: z.string().min(16),
  JWT_EXPIRES_IN: z.string().default("7d"),
  OPENAI_API_KEY: z.string().min(1).optional(),
  OPENAI_MODEL: z.string().default("gpt-4.1-mini"),
  REDIS_URL: z.string().url().optional()
});

export const env = envSchema.parse(process.env);
