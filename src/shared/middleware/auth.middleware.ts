import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error";
import { verifyToken } from "../utils/jwt";

export const requireAuth = (req: Request, _res: Response, next: NextFunction): void => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }

  const token = header.split(" ")[1];
  try {
    req.user = verifyToken(token);
  } catch {
    throw new AppError("Invalid token", 401, "UNAUTHORIZED");
  }
  next();
};
