import { Router } from "express";
import { validate } from "../../core/validate.js";
import { AuthController } from "./auth.controller.js";
import { loginSchema } from "./schemas/login.schema.js";

const router: Router = Router();
const controller = new AuthController();
router.post("/login", validate(loginSchema), controller.login);

export default router;
