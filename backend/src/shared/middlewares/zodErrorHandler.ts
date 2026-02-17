import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function zodErrorHandler(err: unknown, _req: Request, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: {
        message: "Validation error",
        details: err.issues,
      },
    });
  }
  return next(err);
}
