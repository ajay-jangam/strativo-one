/**
 * Global Error Middleware
 *
 * Handles all uncaught application errors.
 * Converts AppError instances into HTTP responses.
 * Hides internal implementation details in production.
 */

import type { ErrorRequestHandler } from "express";
import { ApiResponse } from "../core/ApiResponse.js";
import { AppError } from "../core/AppError.js";
import { env } from "../config/env.js";
import { logger } from "../config/logger.js";

export const errorMiddleware: ErrorRequestHandler = (error, req, res, next) => {
  if (error instanceof AppError) {
    return ApiResponse.error(res, error.message, error.statusCode);
  }

  logger.error({
    message: error.message,
    stack: error.stack,
    path: req.originalUrl,
    method: req.method,
  });

  return ApiResponse.error(
    res,
    env.NODE_ENV === "development" ? error.message : "Internal Server Error",
    500
  );
};
