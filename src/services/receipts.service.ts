import { Receipt } from "@/types";
import { RECEIPTS } from "@/data/mockData";
import { apiClient } from "./apiClient";

let inMemoryReceipts = [...RECEIPTS];

export const receiptsService = {
  async getReceipts(year?: number): Promise<Receipt[]> {
    try {
      const url = year ? `/receipts?year=${year}` : "/receipts";
      const data = await apiClient.get<Receipt[]>(url);
      if (Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Fallback
    }

    if (year) {
      return inMemoryReceipts.filter((r) => r.year === year);
    }
    return inMemoryReceipts;
  },

  async uploadReceipt(data: {
    userId: string | number;
    month: string;
    year: number;
    file?: File;
  }): Promise<Receipt> {
    const newReceipt: Receipt = {
      id: inMemoryReceipts.length + 1,
      month: data.month,
      year: data.year,
      gross: "$450.000",
      net: "$380.000",
      status: "disponible",
    };

    inMemoryReceipts = [newReceipt, ...inMemoryReceipts];
    return newReceipt;
  },
};
