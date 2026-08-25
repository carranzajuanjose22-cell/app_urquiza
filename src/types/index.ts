export type View = "login" | "bulletin" | "receipts" | "admin";
export type Role = "teacher" | "admin";

export interface User {
  name: string;
  role: Role;
  dni: string;
  avatar: string;
}

export type NoticeCategory = "comunicado" | "urgente" | "informativo";

export interface Notice {
  id: number;
  title: string;
  body: string;
  author: string;
  authorRole: string;
  date: string;
  category: NoticeCategory;
}

export interface Receipt {
  id: number;
  month: string;
  year: number;
  gross: string;
  net: string;
  status: "disponible" | "pendiente";
}

export interface AdminUser {
  id: number;
  name: string;
  dni: string;
  role: string;
}
