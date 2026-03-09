import { z } from "zod";

export const createCheckinSchema = z.object({
  body: z.object({
    date: z.string(),
    wins: z.string().optional().nullable(),
    blockers: z.string().optional().nullable(),
    mood: z.number().int().min(1).max(10).optional().nullable(),
    energy: z.number().int().min(1).max(10).optional().nullable(),
    notes: z.string().optional().nullable()
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});

export const checkinDateSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({ date: z.string() }),
  query: z.object({}).default({})
});
