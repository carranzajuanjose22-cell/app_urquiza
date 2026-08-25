import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

// POST /api/auth/login
router.post("/login", AuthController.login);

// GET /api/auth/me (Requiere token)
router.get("/me", authenticate, AuthController.me);

export default router;
