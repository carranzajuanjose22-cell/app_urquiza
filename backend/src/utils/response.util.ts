import { Response } from "express";
import { ApiResponse } from "../types/index.js";

export const sendSuccess = <T>(res: Response, data: T, message?: string, statusCode = 200) => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
  };
  return res.status(statusCode).json(response);
};

export const sendError = (res: Response, error: string, statusCode = 400, message?: string) => {
  const response: ApiResponse = {
    success: false,
    message: message || error,
    error,
  };
  return res.status(statusCode).json(response);
};
