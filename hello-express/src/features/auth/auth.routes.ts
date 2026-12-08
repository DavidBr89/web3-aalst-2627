import { Router } from "express";
import * as AuthController from "./auth.controller.ts";
import { authMiddleware } from "../../shared/middlewares/auth.middleware.ts";
import { validateBody } from "../../shared/middlewares/validation.middleware.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";

const router = Router();

// Login route
router.post("/login", validateBody(loginSchema), AuthController.login);

// Register route
router.post("/register", validateBody(registerSchema), AuthController.register);

// Verify route
router.get("/verify", authMiddleware, AuthController.verify);

// Logout route
router.post("/logout", AuthController.logout);

export default router;
