import type { Request, Response } from "express";
import { tasksService } from "../service/tasks.service";

export class TasksController {
  async list(req: Request, res: Response): Promise<void> {
    const tasks = await tasksService.listTasks(req.user!.userId, req.query.status as string | undefined);
    res.json(tasks);
  }

  async create(req: Request, res: Response): Promise<void> {
    const task = await tasksService.createTask(req.user!.userId, req.body);
    res.status(201).json(task);
  }

  async update(req: Request, res: Response): Promise<void> {
    const task = await tasksService.updateTask(req.user!.userId, req.params.id, req.body);
    res.json(task);
  }

  async complete(req: Request, res: Response): Promise<void> {
    const task = await tasksService.completeTask(req.user!.userId, req.params.id);
    res.json(task);
  }

  async block(req: Request, res: Response): Promise<void> {
    const task = await tasksService.blockTask(req.user!.userId, req.params.id);
    res.json(task);
  }

  async remove(req: Request, res: Response): Promise<void> {
    await tasksService.deleteTask(req.user!.userId, req.params.id);
    res.status(204).send();
  }
}

export const tasksController = new TasksController();
