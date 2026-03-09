import { z } from "zod";

export const updateNotificationSettingsSchema = z.object({
  body: z.object({
    planningReminderEnabled: z.boolean().optional(),
    checkinReminderEnabled: z.boolean().optional()
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});
