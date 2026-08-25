import { Router } from "express";
import { UsersController } from "../controllers/users.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";

const router = Router();

// Todas las rutas de administración de personal requieren rol admin
router.use(authenticate, requireRole(["admin"]));

// GET /api/users - Listar todo el personal
router.get("/", UsersController.getAll);

// GET /api/users/:id - Detalle de un empleado
router.get("/:id", UsersController.getById);

// POST /api/users - Crear nuevo empleado
router.post("/", UsersController.create);

// PUT /api/users/:id - Modificar empleado
router.put("/:id", UsersController.update);

// DELETE /api/users/:id - Eliminar empleado
router.delete("/:id", UsersController.delete);

export default router;
