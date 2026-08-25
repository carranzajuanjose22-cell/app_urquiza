import { IUser } from "../types/index.js";

/**
 * Representación del modelo de Usuario / Empleado
 * Listo para ser adaptado a Prisma, Mongoose, TypeORM o SQL puro
 */
export const UserModel = {
  // Mock inicial de base de datos en memoria
  users: [
    {
      id: 1,
      name: "García, Juan Pablo",
      dni: "28445112",
      role: "teacher" as const,
      avatar: "G",
    },
    {
      id: 2,
      name: "Martínez, Silvia Beatriz",
      dni: "22113447",
      role: "teacher" as const,
      avatar: "M",
    },
    {
      id: 3,
      name: "López, Roberto Héctor",
      dni: "30882003",
      role: "teacher" as const,
      avatar: "L",
    },
    {
      id: 4,
      name: "Fernández, Claudia Inés",
      dni: "25667891",
      role: "teacher" as const,
      avatar: "F",
    },
    {
      id: 5,
      name: "Díaz, Marcelo Ariel",
      dni: "33120445",
      role: "teacher" as const,
      avatar: "D",
    },
    {
      id: 6,
      name: "Torres, Graciela Noemí",
      dni: "19004778",
      role: "non_teaching" as const,
      avatar: "T",
    },
    {
      id: 7,
      name: "Méndez, Laura B.",
      dni: "admin",
      role: "admin" as const,
      avatar: "M",
    },
  ] as IUser[],
};
