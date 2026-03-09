import type { Request, Response } from "express";
import { dayPlansService } from "../service/day-plans.service";

export class DayPlansController {
  async generate(req: Request, res: Response): Promise<void> {
    const plan = await dayPlansService.generateDayPlan({
      userId: req.user!.userId,
      ...req.body
    });
    res.status(201).json(plan);
  }

  async getByDate(req: Request, res: Response): Promise<void> {
    const plan = await dayPlansService.getByDate(req.user!.userId, req.params.date);
    res.json(plan);
  }
}

export const dayPlansController = new DayPlansController();
