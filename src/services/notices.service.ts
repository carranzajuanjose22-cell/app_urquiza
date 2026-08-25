import { Notice, NoticeCategory } from "@/types";
import { NOTICES } from "@/data/mockData";
import { apiClient } from "./apiClient";

let inMemoryNotices = [...NOTICES];

export const noticesService = {
  async getNotices(): Promise<Notice[]> {
    try {
      const data = await apiClient.get<Notice[]>("/notices");
      if (Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Fallback a memoria local
    }
    return inMemoryNotices;
  },

  async createNotice(data: {
    title: string;
    body: string;
    category: NoticeCategory;
    author: string;
    authorRole?: string;
  }): Promise<Notice> {
    try {
      const res = await apiClient.post<Notice>("/notices", data);
      if (res && res.id) {
        inMemoryNotices.unshift(res);
        return res;
      }
    } catch {
      // Fallback a memoria local
    }

    const newNotice: Notice = {
      id: inMemoryNotices.length + 1,
      title: data.title,
      body: data.body,
      category: data.category,
      author: data.author,
      authorRole: data.authorRole || "Dirección",
      date: new Date().toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" }),
    };

    inMemoryNotices = [newNotice, ...inMemoryNotices];
    return newNotice;
  },

  async deleteNotice(id: number): Promise<boolean> {
    try {
      await apiClient.delete(`/notices/${id}`);
    } catch {
      // Fallback
    }
    inMemoryNotices = inMemoryNotices.filter((n) => n.id !== id);
    return true;
  },
};
