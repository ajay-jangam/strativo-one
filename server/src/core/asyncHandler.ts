/**
 * Wraps async controllers and forwards errors
 * to the global error middleware.
 */

import type { Request, Response, RequestHandler, NextFunction } from "express";

export const asyncHandler =
  (fun: RequestHandler): RequestHandler =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fun(req, res, next);
    } catch (error) {
      next(error);
    }
  };
