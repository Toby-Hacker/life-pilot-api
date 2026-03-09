import { AppError } from "../../../shared/utils/app-error";
import { EventType, WorkStatus } from "../../../shared/types/enums";
import { logEvent } from "../../../shared/utils/event-logger";
import { Task } from "../../../shared/database/entities";
import { tasksRepository } from "../repository/tasks.repository";

export class TasksService {
  listTasks(userId: string, status?: string): Promise<Task[]> {
    return tasksRepository.listByUser(userId, status);
  }

  createTask(userId: string, input: Partial<Task>): Promise<Task> {
    return tasksRepository.create({
      userId,
      goalId: input.goalId ?? null,
      projectId: input.projectId ?? null,
      title: input.title,
      description: input.description ?? null,
      estimatedMinutes: input.estimatedMinutes ?? 30,
      dueDate: input.dueDate ?? null,
      priority: input.priority,
      status: input.status ?? WorkStatus.TODO,
      sourceType: input.sourceType
    });
  }

  async getTask(userId: string, taskId: string): Promise<Task> {
    const task = await tasksRepository.findByIdForUser(taskId, userId);
    if (!task) {
      throw new AppError("Task not found", 404, "TASK_NOT_FOUND");
    }

    return task;
  }

  async updateTask(userId: string, taskId: string, input: Partial<Task>): Promise<Task> {
    const task = await this.getTask(userId, taskId);
    return tasksRepository.update(task, input);
  }

  async completeTask(userId: string, taskId: string): Promise<Task> {
    const task = await this.getTask(userId, taskId);
    const updated = await tasksRepository.update(task, { status: WorkStatus.DONE });
    await logEvent(userId, EventType.TASK_COMPLETED, { taskId: task.id, title: task.title });
    return updated;
  }

  async blockTask(userId: string, taskId: string): Promise<Task> {
    const task = await this.getTask(userId, taskId);
    return tasksRepository.update(task, { status: WorkStatus.BLOCKED });
  }

  async deleteTask(userId: string, taskId: string): Promise<void> {
    const task = await this.getTask(userId, taskId);
    await tasksRepository.delete(task);
  }
}

export const tasksService = new TasksService();
