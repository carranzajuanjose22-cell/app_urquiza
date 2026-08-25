import { Request } from "express";

export type Role = "teacher" | "admin" | "non_teaching";

export interface IUser {
  id: string | number;
  name: string;
  dni: string;
  email?: string;
  role: Role;
  avatar?: string;
  password?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type NoticeCategory = "comunicado" | "urgente" | "informativo";

export interface INotice {
  id: string | number;
  title: string;
  body: string;
  author: string;
  authorRole: string;
  date: string;
  category: NoticeCategory;
  createdAt?: Date;
}

export type ReceiptStatus = "disponible" | "pendiente";

export interface IReceipt {
  id: string | number;
  userId: string | number;
  userDni: string;
  month: string;
  year: number;
  gross: string;
  net: string;
  status: ReceiptStatus;
  filePath?: string;
  createdAt?: Date;
}

export interface AuthRequest extends Request {
  user?: {
    id: string | number;
    dni: string;
    role: Role;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
