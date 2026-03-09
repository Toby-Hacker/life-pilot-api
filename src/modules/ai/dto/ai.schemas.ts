import { z } from "zod";

export const GoalBreakdownSchema = z.object({
  milestones: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().optional().nullable(),
      dueDate: z.string().optional().nullable(),
      projects: z.array(
        z.object({
          title: z.string().min(1),
          description: z.string().optional().nullable(),
          tasks: z.array(
            z.object({
              title: z.string().min(1),
              description: z.string().optional().nullable(),
              estimatedMinutes: z.number().int().positive().default(30),
              dueDate: z.string().optional().nullable(),
              priority: z.enum(["low", "medium", "high"]).optional()
            })
          )
        })
      )
    })
  )
});

export const DailyPlanSchema = z.object({
  date: z.string(),
  items: z.array(
    z.object({
      taskId: z.string(),
      plannedMinutes: z.number().int().positive(),
      reason: z.string().optional(),
      plannedStart: z.string().optional().nullable(),
      plannedEnd: z.string().optional().nullable()
    })
  )
});

export const CoachReplySchema = z.object({
  assistantMessage: z.string().min(1),
  suggestedActions: z.array(z.string()).default([])
});

export const WeeklyReviewSchema = z.object({
  summary: z.string().min(1),
  wins: z.array(z.string()).default([]),
  blockers: z.array(z.string()).default([]),
  insights: z.array(z.string()).default([]),
  nextWeekPriorities: z.array(z.string()).default([])
});

export type GoalBreakdownOutput = z.infer<typeof GoalBreakdownSchema>;
export type DailyPlanOutput = z.infer<typeof DailyPlanSchema>;
export type CoachReplyOutput = z.infer<typeof CoachReplySchema>;
export type WeeklyReviewOutput = z.infer<typeof WeeklyReviewSchema>;
