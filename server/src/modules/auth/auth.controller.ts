import type { Request, RequestHandler, Response } from "express";
import { ApiResponse } from "../../core/ApiResponse.js";
import { asyncHandler } from "../../core/asyncHandler.js";
import { AuthService } from "./auth.service.js";

const authService = new AuthService();

export class AuthController {
  login: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;
    const user = authService.login(email);

    return ApiResponse.success(res, user, "Login Successful");
  });
}
