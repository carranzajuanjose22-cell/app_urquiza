import { Request, Response, NextFunction } from "express";
import { UsersService } from "../services/users.service.js";
import { sendSuccess, sendError } from "../utils/response.util.js";

export const UsersController = {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const users = await UsersService.getAll();
      return sendSuccess(res, users);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = await UsersService.getById(id);
      if (!user) {
        return sendError(res, "Usuario no encontrado", 404);
      }
      return sendSuccess(res, user);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, dni, role, email } = req.body;
      if (!name || !dni || !role) {
        return sendError(res, "Nombre, DNI y Rol son campos requeridos.", 400);
      }

      const user = await UsersService.create({ name, dni, role, email });
      return sendSuccess(res, user, "Usuario creado exitosamente", 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = await UsersService.update(id, req.body);
      if (!user) {
        return sendError(res, "Usuario no encontrado", 404);
      }
      return sendSuccess(res, user, "Usuario actualizado exitosamente");
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const deleted = await UsersService.delete(id);
      if (!deleted) {
        return sendError(res, "Usuario no encontrado o ya eliminado", 404);
      }
      return sendSuccess(res, { id }, "Usuario eliminado exitosamente");
    } catch (err) {
      next(err);
    }
  },
};
