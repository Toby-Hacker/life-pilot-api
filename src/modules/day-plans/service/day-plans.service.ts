import { In } from "typeorm";
import { aiService } from "../../ai/service/ai.service";
import { AppDataSource } from "../../../shared/database/data-source";
import { DayPlan, Task } from "../../../shared/database/entities";
import { AppError } from "../../../shared/utils/app-error";
import { DayPlanStatus, EventType, WorkStatus } from "../../../shared/types/enums";
import { todayISO } from "../../../shared/utils/date";
import { logEvent } from "../../../shared/utils/event-logger";
import { dayPlansRepository } from "../repository/day-plans.repository";

export class DayPlansService {
  private readonly taskRepo = AppDataSource.getRepository(Task);

  async generateDayPlan(input: {
    userId: string;
    date?: string;
    availableMinutes: number;
    taskIds?: string[];
  }): Promise<DayPlan | null> {
    const date = input.date ?? todayISO();

    const whereBase = {
      userId: input.userId,
      status: In([WorkStatus.TODO, WorkStatus.DOING])
    };

    const tasks = await this.taskRepo.find({
      where: input.taskIds?.length
        ? {
            ...whereBase,
            id: In(input.taskIds)
          }
        : whereBase,
      order: {
        dueDate: "ASC",
        createdAt: "ASC"
      }
    });

    if (tasks.length === 0) {
      throw new AppError("No candidate tasks found for plan generation", 400, "NO_TASKS_FOR_PLAN");
    }

    const aiOutput = await aiService.generateDailyPlan({
      date,
      availableMinutes: input.availableMinutes,
      tasks: tasks.map((task) => ({
        id: task.id,
        title: task.title,
        dueDate: task.dueDate,
        priority: task.priority,
        estimatedMinutes: task.estimatedMinutes
      }))
    });

    let dayPlan = await dayPlansRepository.findByDate(input.userId, date);
    if (!dayPlan) {
      dayPlan = dayPlansRepository.create({
        userId: input.userId,
        date,
        availableMinutes: input.availableMinutes,
        status: DayPlanStatus.ACTIVE
      });
      dayPlan = await dayPlansRepository.save(dayPlan);
    } else {
      dayPlan.availableMinutes = input.availableMinutes;
      dayPlan.status = DayPlanStatus.ACTIVE;
      dayPlan = await dayPlansRepository.save(dayPlan);
    }

    const validTaskIds = new Set(tasks.map((task) => task.id));
    const items = aiOutput.items
      .filter((item) => validTaskIds.has(item.taskId))
      .map((item, index) =>
        dayPlansRepository.createItem({
          dayPlanId: dayPlan.id,
          taskId: item.taskId,
          orderIndex: index,
          plannedMinutes: item.plannedMinutes,
          plannedStart: item.plannedStart ? new Date(item.plannedStart) : null,
          plannedEnd: item.plannedEnd ? new Date(item.plannedEnd) : null
        })
      );

    await dayPlansRepository.replaceItems(dayPlan.id, items);

    await logEvent(input.userId, EventType.PLAN_GENERATED, {
      dayPlanId: dayPlan.id,
      date,
      itemCount: items.length
    });

    return dayPlansRepository.findByDate(input.userId, date);
  }

  async getByDate(userId: string, date: string): Promise<DayPlan | null> {
    return dayPlansRepository.findByDate(userId, date);
  }
}

export const dayPlansService = new DayPlansService();
