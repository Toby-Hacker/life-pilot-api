import { In } from "typeorm";
import { aiService } from "../../ai/service/ai.service";
import { AppDataSource } from "../../../shared/database/data-source";
import { CheckIn, DayPlan, Goal, Task } from "../../../shared/database/entities";
import { todayISO } from "../../../shared/utils/date";
import { WorkStatus } from "../../../shared/types/enums";

export class CoachService {
  private readonly goalRepo = AppDataSource.getRepository(Goal);
  private readonly dayPlanRepo = AppDataSource.getRepository(DayPlan);
  private readonly taskRepo = AppDataSource.getRepository(Task);
  private readonly checkinRepo = AppDataSource.getRepository(CheckIn);

  async createMessage(input: { userId: string; userMessage: string }): Promise<{
    assistantMessage: string;
    suggestedActions: string[];
  }> {
    const today = todayISO();

    const [goals, dayPlan, tasks, recentCheckin] = await Promise.all([
      this.goalRepo.find({ where: { userId: input.userId }, order: { createdAt: "DESC" }, take: 5 }),
      this.dayPlanRepo.findOne({
        where: { userId: input.userId, date: today },
        relations: { items: { task: true } }
      }),
      this.taskRepo.find({
        where: { userId: input.userId, status: In([WorkStatus.TODO, WorkStatus.DOING, WorkStatus.BLOCKED]) },
        order: { dueDate: "ASC", createdAt: "DESC" },
        take: 10
      }),
      this.checkinRepo.findOne({
        where: { userId: input.userId },
        order: { date: "DESC" }
      })
    ]);

    return aiService.generateCoachResponse({
      userMessage: input.userMessage,
      goalsSummary: JSON.stringify(
        goals.map((goal) => ({ title: goal.title, status: goal.status, targetDate: goal.targetDate }))
      ),
      dayPlanSummary: JSON.stringify(
        dayPlan?.items?.map((item) => ({
          taskTitle: item.task?.title,
          plannedMinutes: item.plannedMinutes,
          status: item.status
        })) ?? []
      ),
      openTasksSummary: JSON.stringify(
        tasks.map((task) => ({ title: task.title, status: task.status, dueDate: task.dueDate, priority: task.priority }))
      ),
      recentCheckinSummary: recentCheckin
        ? JSON.stringify({
            wins: recentCheckin.wins,
            blockers: recentCheckin.blockers,
            mood: recentCheckin.mood,
            energy: recentCheckin.energy,
            notes: recentCheckin.notes
          })
        : "No recent check-in"
    });
  }
}

export const coachService = new CoachService();
