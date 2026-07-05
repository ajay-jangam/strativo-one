import type { Response, Request, RequestHandler } from "express";
import { HealthService } from "./health.service.js";
import { ApiResponse } from "../../core/ApiResponse.js";
import { asyncHandler } from "../../core/asyncHandler.js";

const healthService = new HealthService();

export class HealthController {
  getHealth: RequestHandler = asyncHandler(
    async (req: Request, res: Response) => {
      const result = healthService.getHealth();

      ApiResponse.success(res, result, "Health check completed successfully");
    }
  );
}
