import { z } from "zod";

const taskBody = z.object({
  goalId: z.string().uuid().optional().nullable(),
  projectId: z.string().uuid().optional().nullable(),
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  estimatedMinutes: z.number().int().positive().optional(),
  dueDate: z.string().optional().nullable(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["todo", "doing", "done", "blocked"]).optional(),
  sourceType: z.enum(["manual", "ai_breakdown", "daily_plan"]).optional()
});

export const createTaskSchema = z.object({
  body: taskBody,
  params: z.object({}).default({}),
  query: z.object({}).default({})
});

export const updateTaskSchema = z.object({
  body: taskBody.partial(),
  params: z.object({ id: z.string().uuid() }),
  query: z.object({}).default({})
});

export const taskIdSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({ id: z.string().uuid() }),
  query: z.object({}).default({})
});

export const listTasksSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({}).default({}),
  query: z.object({
    status: z.enum(["todo", "doing", "done", "blocked"]).optional()
  })
});
