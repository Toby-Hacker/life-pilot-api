import OpenAI from "openai";
import { z, type ZodTypeAny } from "zod";
import { env } from "../../../shared/config/env";
import { AppError } from "../../../shared/utils/app-error";
import { logger } from "../../../shared/utils/logger";
import {
  CoachReplySchema,
  DailyPlanSchema,
  GoalBreakdownSchema,
  type CoachReplyOutput,
  type DailyPlanOutput,
  type GoalBreakdownOutput,
  type WeeklyReviewOutput,
  WeeklyReviewSchema
} from "../dto/ai.schemas";
import {
  coachPrompt,
  dailyPlanningPrompt,
  goalBreakdownPrompt,
  weeklyReviewPrompt
} from "./prompt-templates";

export class AIService {
  private client: OpenAI | null = null;

  private getClient(): OpenAI {
    if (!env.OPENAI_API_KEY) {
      throw new AppError("OPENAI_API_KEY is required for AI endpoints", 500, "AI_CONFIG_MISSING");
    }

    if (!this.client) {
      this.client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
    }

    return this.client;
  }

  private async generateStructured<TSchema extends ZodTypeAny>(
    prompt: string,
    schema: TSchema,
    retries = 2
  ): Promise<z.infer<TSchema>> {
    let lastError: unknown;

    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        const client = this.getClient();
        const response = await client.chat.completions.create({
          model: env.OPENAI_MODEL,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "You are a reliable planning assistant. Always return strictly valid JSON that matches the requested schema."
            },
            {
              role: "user",
              content: prompt
            }
          ]
        });

        const content = response.choices[0]?.message?.content;
        if (!content) {
          throw new AppError("AI returned empty content", 502, "AI_EMPTY_RESPONSE");
        }

        const parsed = JSON.parse(content) as unknown;
        return schema.parse(parsed);
      } catch (error) {
        lastError = error;
        logger.warn("AI request failed", { attempt, error });
      }
    }

    logger.error("AI request exhausted retries", { error: lastError });
    throw new AppError("AI service failed to generate valid output", 502, "AI_GENERATION_FAILED", lastError);
  }

  async generateGoalBreakdown(input: {
    goalTitle: string;
    goalDescription?: string | null;
    targetDate?: string | null;
  }): Promise<GoalBreakdownOutput> {
    return this.generateStructured(goalBreakdownPrompt(input), GoalBreakdownSchema);
  }

  async generateDailyPlan(input: {
    date: string;
    availableMinutes: number;
    tasks: Array<{
      id: string;
      title: string;
      dueDate: string | null;
      priority: string;
      estimatedMinutes: number;
    }>;
  }): Promise<DailyPlanOutput> {
    return this.generateStructured(dailyPlanningPrompt(input), DailyPlanSchema);
  }

  async generateCoachResponse(input: {
    userMessage: string;
    goalsSummary: string;
    dayPlanSummary: string;
    openTasksSummary: string;
    recentCheckinSummary: string;
  }): Promise<CoachReplyOutput> {
    return this.generateStructured(coachPrompt(input), CoachReplySchema);
  }

  async generateWeeklyReview(input: {
    weekStart: string;
    completedTasks: string[];
    missedTasks: string[];
    checkins: string[];
  }): Promise<WeeklyReviewOutput> {
    return this.generateStructured(weeklyReviewPrompt(input), WeeklyReviewSchema);
  }
}

export const aiService = new AIService();
