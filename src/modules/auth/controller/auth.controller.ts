import type { Request, Response } from "express";
import { authService } from "../service/auth.service";

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const result = await authService.register(req.body);
    res.status(201).json(result);
  }

  async login(req: Request, res: Response): Promise<void> {
    const result = await authService.login(req.body);
    res.json(result);
  }

  async me(req: Request, res: Response): Promise<void> {
    const userId = req.user?.userId;
    const result = await authService.me(userId as string);
    res.json(result);
  }

  async logout(_req: Request, res: Response): Promise<void> {
    const result = authService.logout();
    res.json(result);
  }
}

export const authController = new AuthController();
