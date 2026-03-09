import type { Request, Response } from "express";
import { checkinsService } from "../service/checkins.service";

export class CheckinsController {
  async create(req: Request, res: Response): Promise<void> {
    const checkin = await checkinsService.upsertCheckin({
      userId: req.user!.userId,
      ...req.body
    });
    res.status(201).json(checkin);
  }

  async getByDate(req: Request, res: Response): Promise<void> {
    const checkin = await checkinsService.getByDate(req.user!.userId, req.params.date);
    res.json(checkin);
  }
}

export const checkinsController = new CheckinsController();
