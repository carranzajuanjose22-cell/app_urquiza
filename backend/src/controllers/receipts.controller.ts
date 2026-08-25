import { Response, NextFunction } from "express";
import { ReceiptsService } from "../services/receipts.service.js";
import { AuthRequest } from "../types/index.js";
import { sendSuccess, sendError } from "../utils/response.util.js";

export const ReceiptsController = {
  async getAll(_req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const receipts = await ReceiptsService.getAll();
      return sendSuccess(res, receipts);
    } catch (err) {
      next(err);
    }
  },

  async getMyReceipts(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userDni = req.user?.dni;
      if (!userDni) {
        return sendError(res, "No autorizado", 401);
      }

      const year = req.query.year ? parseInt(req.query.year as string, 10) : undefined;
      const receipts = await ReceiptsService.getByUserDni(userDni, year);
      return sendSuccess(res, receipts);
    } catch (err) {
      next(err);
    }
  },

  async upload(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { userId, userDni, month, year, gross, net } = req.body;
      const file = req.file;

      if (!userId || !month || !year) {
        return sendError(res, "Empleado, mes y año son obligatorios.", 400);
      }

      const receipt = await ReceiptsService.create({
        userId,
        userDni: userDni || "0",
        month,
        year: parseInt(year, 10),
        gross: gross || "$0",
        net: net || "$0",
        filePath: file ? file.path : undefined,
      });

      return sendSuccess(res, receipt, "Recibo cargado con éxito", 201);
    } catch (err) {
      next(err);
    }
  },

  async bulkUpload(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const file = req.file;
      if (!file) {
        return sendError(res, "Debe subir un archivo .ZIP con los recibos", 400);
      }

      // Procesar ZIP en fases futuras
      return sendSuccess(
        res,
        { fileName: file.filename, size: file.size },
        "Archivo ZIP recibido para procesamiento por lotes"
      );
    } catch (err) {
      next(err);
    }
  },
};
