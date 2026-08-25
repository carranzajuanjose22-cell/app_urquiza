import { ReceiptModel } from "../models/receipt.model.js";
import { IReceipt } from "../types/index.js";

export const ReceiptsService = {
  async getAll(): Promise<IReceipt[]> {
    return ReceiptModel.receipts;
  },

  async getByUserDni(userDni: string, year?: number): Promise<IReceipt[]> {
    return ReceiptModel.receipts.filter((r) => {
      const matchDni = r.userDni === userDni;
      const matchYear = year ? r.year === year : true;
      return matchDni && matchYear;
    });
  },

  async create(data: {
    userId: string | number;
    userDni: string;
    month: string;
    year: number;
    gross: string;
    net: string;
    filePath?: string;
  }): Promise<IReceipt> {
    const newReceipt: IReceipt = {
      id: ReceiptModel.receipts.length + 1,
      userId: data.userId,
      userDni: data.userDni,
      month: data.month,
      year: data.year,
      gross: data.gross,
      net: data.net,
      status: "disponible",
      filePath: data.filePath,
      createdAt: new Date(),
    };

    ReceiptModel.receipts.unshift(newReceipt);
    return newReceipt;
  },
};
