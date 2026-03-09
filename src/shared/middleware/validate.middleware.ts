import type { NextFunction, Request, Response } from "express";
import type { AnyZodObject, ZodEffects } from "zod";
import { AppError } from "../utils/app-error";

type Schema = AnyZodObject | ZodEffects<AnyZodObject>;

export const validateRequest = (schema: Schema) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!result.success) {
      throw new AppError("Validation failed", 400, "VALIDATION_ERROR", result.error.flatten());
    }

    req.body = result.data.body;
    req.params = result.data.params;
    req.query = result.data.query;
    next();
  };
};
