import { z } from "zod";

export const updateUserPreferencesSchema = z.object({
  body: z.object({
    timezone: z.string().optional(),
    planningTime: z.string().optional().nullable(),
    checkinTime: z.string().optional().nullable()
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});
