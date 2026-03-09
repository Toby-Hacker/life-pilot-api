import type { Request, Response } from "express";
import { goalsService } from "../service/goals.service";

export class GoalsController {
  async list(req: Request, res: Response): Promise<void> {
    const goals = await goalsService.listGoals(req.user!.userId);
    res.json(goals);
  }

  async create(req: Request, res: Response): Promise<void> {
    const goal = await goalsService.createGoal(req.user!.userId, req.body);
    res.status(201).json(goal);
  }

  async getById(req: Request, res: Response): Promise<void> {
    const goal = await goalsService.getGoal(req.user!.userId, req.params.id);
    res.json(goal);
  }

  async update(req: Request, res: Response): Promise<void> {
    const goal = await goalsService.updateGoal(req.user!.userId, req.params.id, req.body);
    res.json(goal);
  }

  async remove(req: Request, res: Response): Promise<void> {
    await goalsService.deleteGoal(req.user!.userId, req.params.id);
    res.status(204).send();
  }

  async breakdown(req: Request, res: Response): Promise<void> {
    const result = await goalsService.breakdownGoal(req.user!.userId, req.params.id);
    res.json(result);
  }
}

export const goalsController = new GoalsController();
