import { z } from "zod";

export const generateWeeklyReviewSchema = z.object({
  body: z.object({
    weekStart: z.string().optional()
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});
