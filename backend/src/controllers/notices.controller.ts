import { Request, Response, NextFunction } from "express";
import { NoticesService } from "../services/notices.service.js";
import { sendSuccess, sendError } from "../utils/response.util.js";

export const NoticesController = {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const notices = await NoticesService.getAll();
      return sendSuccess(res, notices);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      const notice = await NoticesService.getById(id);
      if (!notice) {
        return sendError(res, "Aviso no encontrado", 404);
      }
      return sendSuccess(res, notice);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { title, body, category, author, authorRole } = req.body;
      if (!title || !body || !category) {
        return sendError(res, "Título, cuerpo y categoría son obligatorios.", 400);
      }

      const notice = await NoticesService.create({
        title,
        body,
        category,
        author: author || "Dirección",
        authorRole,
      });

      return sendSuccess(res, notice, "Aviso publicado con éxito", 201);
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      const deleted = await NoticesService.delete(id);
      if (!deleted) {
        return sendError(res, "Aviso no encontrado o ya eliminado", 404);
      }
      return sendSuccess(res, { id }, "Aviso eliminado correctamente");
    } catch (err) {
      next(err);
    }
  },
};
