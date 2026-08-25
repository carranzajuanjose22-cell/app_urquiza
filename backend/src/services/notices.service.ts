import { NoticeModel } from "../models/notice.model.js";
import { INotice, NoticeCategory } from "../types/index.js";

export const NoticesService = {
  async getAll(): Promise<INotice[]> {
    return NoticeModel.notices;
  },

  async getById(id: number): Promise<INotice | undefined> {
    return NoticeModel.notices.find((n) => n.id === id);
  },

  async create(data: {
    title: string;
    body: string;
    category: NoticeCategory;
    author: string;
    authorRole?: string;
  }): Promise<INotice> {
    const newNotice: INotice = {
      id: NoticeModel.notices.length + 1,
      title: data.title,
      body: data.body,
      category: data.category,
      author: data.author,
      authorRole: data.authorRole || "Dirección",
      date: new Date().toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" }),
      createdAt: new Date(),
    };

    NoticeModel.notices.unshift(newNotice);
    return newNotice;
  },

  async delete(id: number): Promise<boolean> {
    const initialLen = NoticeModel.notices.length;
    NoticeModel.notices = NoticeModel.notices.filter((n) => n.id !== id);
    return NoticeModel.notices.length < initialLen;
  },
};
