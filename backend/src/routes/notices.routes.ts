import { Router } from "express";
import { NoticesController } from "../controllers/notices.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";

const router = Router();

// GET /api/notices - Listar todos los avisos
router.get("/", NoticesController.getAll);

// GET /api/notices/:id - Ver un aviso por ID
router.get("/:id", NoticesController.getById);

// POST /api/notices - Crear un nuevo aviso (solo admin)
router.post("/", authenticate, requireRole(["admin"]), NoticesController.create);

// DELETE /api/notices/:id - Eliminar aviso (solo admin)
router.delete("/:id", authenticate, requireRole(["admin"]), NoticesController.delete);

export default router;
