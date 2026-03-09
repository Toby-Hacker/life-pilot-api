import { Between, LessThanOrEqual } from "typeorm";
import { aiService } from "../../ai/service/ai.service";
import { AppDataSource } from "../../../shared/database/data-source";
import { CheckIn, DayPlan, Task, WeeklyReview } from "../../../shared/database/entities";
import { EventType, WorkStatus } from "../../../shared/types/enums";
import { addDaysISO, startOfWeekISO } from "../../../shared/utils/date";
import { logEvent } from "../../../shared/utils/event-logger";
import { reviewsRepository } from "../repository/reviews.repository";

export class ReviewsService {
  private readonly taskRepo = AppDataSource.getRepository(Task);
  private readonly checkinRepo = AppDataSource.getRepository(CheckIn);
  private readonly dayPlanRepo = AppDataSource.getRepository(DayPlan);

  async generateWeeklyReview(userId: string, weekStartInput?: string): Promise<WeeklyReview & { insights?: string[] }> {
    const weekStart = weekStartInput ?? startOfWeekISO();
    const weekEnd = addDaysISO(weekStart, 6);

    const [completedTasks, missedTasks, checkins, dayPlans] = await Promise.all([
      this.taskRepo.find({
        where: {
          userId,
          status: WorkStatus.DONE,
          dueDate: Between(weekStart, weekEnd)
        }
      }),
      this.taskRepo.find({
        where: {
          userId,
          status: WorkStatus.TODO,
          dueDate: LessThanOrEqual(weekEnd)
        }
      }),
      this.checkinRepo.find({
        where: {
          userId,
          date: Between(weekStart, weekEnd)
        },
        order: {
          date: "ASC"
        }
      }),
      this.dayPlanRepo.find({
        where: {
          userId,
          date: Between(weekStart, weekEnd)
        },
        relations: {
          items: true
        }
      })
    ]);

    const aiResult = await aiService.generateWeeklyReview({
      weekStart,
      completedTasks: completedTasks.map((task) => task.title),
      missedTasks: missedTasks.map((task) => task.title),
      checkins: checkins.map(
        (checkin) => `date=${checkin.date}; wins=${checkin.wins ?? ""}; blockers=${checkin.blockers ?? ""}`
      )
    });

    const dayPlanCoverage = `${dayPlans.length} day plans generated this week`;
    const existing = await reviewsRepository.findByWeek(userId, weekStart);

    const review = existing ?? reviewsRepository.create({ userId, weekStart });
    review.summary = `${aiResult.summary}. ${dayPlanCoverage}.`;
    review.wins = aiResult.wins.join("\n");
    review.blockers = aiResult.blockers.join("\n");
    review.nextWeekPriorities = aiResult.nextWeekPriorities.join("\n");

    const saved = await reviewsRepository.save(review);

    await logEvent(userId, EventType.REVIEW_GENERATED, {
      weeklyReviewId: saved.id,
      weekStart,
      completedCount: completedTasks.length,
      missedCount: missedTasks.length
    });

    return {
      ...saved,
      insights: aiResult.insights
    };
  }
}

export const reviewsService = new ReviewsService();
