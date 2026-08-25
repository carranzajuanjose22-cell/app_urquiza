import { IReceipt } from "../types/index.js";

/**
 * Representación del modelo de Recibos de Sueldo
 * Listo para ser adaptado a Prisma, Mongoose, TypeORM o SQL puro
 */
export const ReceiptModel = {
  receipts: [
    { id: 1, userId: 1, userDni: "28445112", month: "Agosto", year: 2026, gross: "$458.320", net: "$387.140", status: "disponible" as const },
    { id: 2, userId: 1, userDni: "28445112", month: "Julio", year: 2026, gross: "$441.800", net: "$373.490", status: "disponible" as const },
    { id: 3, userId: 1, userDni: "28445112", month: "Junio", year: 2026, gross: "$441.800", net: "$373.490", status: "disponible" as const },
    { id: 4, userId: 1, userDni: "28445112", month: "Mayo", year: 2026, gross: "$410.600", net: "$347.950", status: "disponible" as const },
    { id: 5, userId: 1, userDni: "28445112", month: "Abril", year: 2026, gross: "$410.600", net: "$347.950", status: "disponible" as const },
    { id: 6, userId: 1, userDni: "28445112", month: "Marzo", year: 2026, gross: "$388.200", net: "$328.700", status: "disponible" as const },
    { id: 7, userId: 1, userDni: "28445112", month: "Febrero", year: 2026, gross: "$388.200", net: "$328.700", status: "disponible" as const },
    { id: 8, userId: 1, userDni: "28445112", month: "Enero", year: 2026, gross: "$354.100", net: "$300.000", status: "disponible" as const },
    { id: 9, userId: 1, userDni: "28445112", month: "Diciembre", year: 2025, gross: "$354.100", net: "$300.000", status: "disponible" as const },
  ] as IReceipt[],
};
