import { Request, Response, NextFunction } from "express";
import { config } from "../config/index.js";
import { sendError } from "../utils/response.util.js";

export const errorHandler = (
  err: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Error interno del servidor";

  if (config.nodeEnv === "development") {
    console.error("[Error Handler]", err);
  }

  return sendError(res, message, statusCode);
};

export const notFoundHandler = (req: Request, res: Response) => {
  return sendError(res, `Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404);
};
