import type { Request, Response } from "express";
import { usersService } from "../service/users.service";

export class UsersController {
  async me(req: Request, res: Response): Promise<void> {
    const user = await usersService.getProfile(req.user!.userId);
    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      timezone: user.timezone,
      planningTime: user.planningTime,
      checkinTime: user.checkinTime,
      createdAt: user.createdAt
    });
  }

  async updatePreferences(req: Request, res: Response): Promise<void> {
    const user = await usersService.updatePreferences(req.user!.userId, req.body);
    res.json({
      id: user.id,
      timezone: user.timezone,
      planningTime: user.planningTime,
      checkinTime: user.checkinTime
    });
  }
}

export const usersController = new UsersController();
