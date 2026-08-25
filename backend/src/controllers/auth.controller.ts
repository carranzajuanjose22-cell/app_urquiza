import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.service.js";
import { AuthRequest } from "../types/index.js";
import { sendSuccess, sendError } from "../utils/response.util.js";

export const AuthController = {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { dni, password } = req.body;
      if (!dni) {
        return sendError(res, "El DNI/Usuario es requerido.", 400);
      }

      const result = await AuthService.login(dni, password);
      return sendSuccess(res, result, "Inicio de sesión exitoso");
    } catch (err: unknown) {
      if (err instanceof Error) {
        return sendError(res, err.message, 401);
      }
      next(err);
    }
  },

  async me(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return sendError(res, "No autorizado", 401);
      }

      const user = await AuthService.getCurrentUser(req.user.id);
      if (!user) {
        return sendError(res, "Usuario no encontrado", 404);
      }

      return sendSuccess(res, user);
    } catch (err) {
      next(err);
    }
  },
};
