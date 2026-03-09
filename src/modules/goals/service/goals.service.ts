import { AppDataSource } from "../../../shared/database/data-source";
import { Goal, Milestone, Project, Task } from "../../../shared/database/entities";
import { AppError } from "../../../shared/utils/app-error";
import { EventType, GoalPriority, TaskSourceType, WorkStatus } from "../../../shared/types/enums";
import { logEvent } from "../../../shared/utils/event-logger";
import { aiService } from "../../ai/service/ai.service";
import { goalsRepository } from "../repository/goals.repository";

export class GoalsService {
  listGoals(userId: string): Promise<Goal[]> {
    return goalsRepository.listByUser(userId);
  }

  async createGoal(userId: string, input: Partial<Goal>): Promise<Goal> {
    const goal = await goalsRepository.create({
      userId,
      title: input.title,
      description: input.description ?? null,
      targetDate: input.targetDate ?? null,
      priority: input.priority,
      status: input.status
    });

    await logEvent(userId, EventType.GOAL_CREATED, { goalId: goal.id, title: goal.title });
    return goal;
  }

  async getGoal(userId: string, goalId: string): Promise<Goal> {
    const goal = await goalsRepository.findByIdForUser(goalId, userId);
    if (!goal) {
      throw new AppError("Goal not found", 404, "GOAL_NOT_FOUND");
    }

    return goal;
  }

  async updateGoal(userId: string, goalId: string, input: Partial<Goal>): Promise<Goal> {
    const goal = await this.getGoal(userId, goalId);
    return goalsRepository.update(goal, input);
  }

  async deleteGoal(userId: string, goalId: string): Promise<void> {
    const goal = await this.getGoal(userId, goalId);
    await goalsRepository.delete(goal);
  }

  async breakdownGoal(userId: string, goalId: string): Promise<{
    goalId: string;
    milestones: number;
    projects: number;
    tasks: number;
  }> {
    const goal = await this.getGoal(userId, goalId);
    const breakdown = await aiService.generateGoalBreakdown({
      goalTitle: goal.title,
      goalDescription: goal.description,
      targetDate: goal.targetDate
    });

    const summary = await AppDataSource.transaction(async (manager) => {
      await manager.delete(Task, {
        goalId,
        sourceType: TaskSourceType.AI_BREAKDOWN
      });
      await manager.delete(Project, { goalId });
      await manager.delete(Milestone, { goalId });

      let projectCount = 0;
      let taskCount = 0;

      for (let milestoneIndex = 0; milestoneIndex < breakdown.milestones.length; milestoneIndex += 1) {
        const milestoneInput = breakdown.milestones[milestoneIndex];
        const milestone = manager.create(Milestone, {
          goalId,
          title: milestoneInput.title,
          description: milestoneInput.description ?? null,
          dueDate: milestoneInput.dueDate ?? null,
          orderIndex: milestoneIndex
        });
        const savedMilestone = await manager.save(milestone);

        for (const projectInput of milestoneInput.projects) {
          const project = manager.create(Project, {
            goalId,
            milestoneId: savedMilestone.id,
            title: projectInput.title,
            description: projectInput.description ?? null
          });
          const savedProject = await manager.save(project);
          projectCount += 1;

          for (const taskInput of projectInput.tasks) {
            const task = manager.create(Task, {
              userId,
              goalId,
              projectId: savedProject.id,
              title: taskInput.title,
              description: taskInput.description ?? null,
              estimatedMinutes: taskInput.estimatedMinutes,
              dueDate: taskInput.dueDate ?? null,
              priority: (taskInput.priority as GoalPriority | undefined) ?? GoalPriority.MEDIUM,
              status: WorkStatus.TODO,
              sourceType: TaskSourceType.AI_BREAKDOWN
            });
            await manager.save(task);
            taskCount += 1;
          }
        }
      }

      return {
        milestones: breakdown.milestones.length,
        projects: projectCount,
        tasks: taskCount
      };
    });

    return {
      goalId,
      ...summary
    };
  }
}

export const goalsService = new GoalsService();
