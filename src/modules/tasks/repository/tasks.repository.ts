import { AppDataSource } from "../../../shared/database/data-source";
import { Task } from "../../../shared/database/entities";

export class TasksRepository {
  private readonly taskRepo = AppDataSource.getRepository(Task);

  async listByUser(userId: string, status?: string): Promise<Task[]> {
    return this.taskRepo.find({
      where: status ? { userId, status: status as Task["status"] } : { userId },
      order: { createdAt: "DESC" }
    });
  }

  findByIdForUser(taskId: string, userId: string): Promise<Task | null> {
    return this.taskRepo.findOne({ where: { id: taskId, userId } });
  }

  create(data: Partial<Task>): Promise<Task> {
    const task = this.taskRepo.create(data);
    return this.taskRepo.save(task);
  }

  update(task: Task, patch: Partial<Task>): Promise<Task> {
    Object.assign(task, patch);
    return this.taskRepo.save(task);
  }

  delete(task: Task): Promise<Task> {
    return this.taskRepo.remove(task);
  }
}

export const tasksRepository = new TasksRepository();
