import { z } from "zod";

export const coachMessageSchema = z.object({
  body: z.object({
    userMessage: z.string().min(1),
    currentGoals: z.any().optional(),
    todayPlan: z.any().optional(),
    openTasks: z.any().optional(),
    recentCheckin: z.any().optional()
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});
