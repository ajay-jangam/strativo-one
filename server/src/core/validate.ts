import type { RequestHandler } from "express";
import type { ZodSchema } from "zod";
import { AppError } from "./AppError.js";

export const validate =
  (schema: ZodSchema): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new AppError(result.error.issues[0]?.message || "Validation error", 400)
      );
    }

    req.body = result.data;

    next();
  };
