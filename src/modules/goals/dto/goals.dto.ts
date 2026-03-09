import { z } from "zod";

const goalBody = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  targetDate: z.string().optional().nullable(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["active", "paused", "completed", "archived"]).optional()
});

export const createGoalSchema = z.object({
  body: goalBody,
  params: z.object({}).default({}),
  query: z.object({}).default({})
});

export const updateGoalSchema = z.object({
  body: goalBody.partial(),
  params: z.object({ id: z.string().uuid() }),
  query: z.object({}).default({})
});

export const goalIdSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({ id: z.string().uuid() }),
  query: z.object({}).default({})
});
