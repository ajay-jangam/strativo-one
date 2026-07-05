import type { Response } from "express";

export class ApiResponse {
  // Send a successful API response.

  static success<T>(
    res: Response,
    data: T,
    message = "Request completed successfully",
    statusCode = 200
  ) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    });
  }

  // Send an error API response.

  static error(
    res: Response,
    message = "Something went wrong",
    statusCode = 500,
    errors?: unknown
  ) {
    return res.status(statusCode).json({
      success: false,
      message,
      errors,
      timestamp: new Date().toISOString(),
    });
  }
}
