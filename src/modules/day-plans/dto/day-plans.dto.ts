import { z } from "zod";

export const generateDayPlanSchema = z.object({
  body: z.object({
    date: z.string().optional(),
    availableMinutes: z.number().int().positive(),
    taskIds: z.array(z.string().uuid()).optional()
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});

export const dayPlanDateSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({ date: z.string() }),
  query: z.object({}).default({})
});
