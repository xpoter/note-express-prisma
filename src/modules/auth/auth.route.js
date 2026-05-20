import { Router } from "express";

import AuthController from "./auth.controller.js";
import { loginSchema, registerSchema } from "./auth.validation.js";
import validate from "../../common/middleware/validate.middleware.js";

const router = Router();

const authController = new AuthController();

router.post("/register", validate(registerSchema),authController.register);

router.post("/login", validate(loginSchema) ,authController.login);

// router.post("/refresh", authController.refresh);

// router.post("/logout", authController.logout);

export default router;
