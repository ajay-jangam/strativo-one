import type { Response, Request, NextFunction } from "express";
import { ApiResponse } from "../core/ApiResponse.js";

export const notFoudMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  return ApiResponse.error(
    res,
    `Route ${req.method} ${req.originalUrl} not found`,
    404
  );
};
