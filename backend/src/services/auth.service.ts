import jwt from "jsonwebtoken";
import { config } from "../config/index.js";
import { UserModel } from "../models/user.model.js";
import { Role, IUser } from "../types/index.js";

export const AuthService = {
  async login(dni: string, _password?: string): Promise<{ token: string; user: Omit<IUser, "password"> }> {
    // Para demo: admin o 12345678 / DNI existente
    let user = UserModel.users.find((u) => u.dni === dni);

    if (!user) {
      if (dni === "admin") {
        user = { id: 99, name: "Méndez, Laura B.", dni: "admin", role: "admin", avatar: "M" };
      } else if (dni === "12345678") {
        user = { id: 1, name: "García, Juan Pablo", dni: "28445112", role: "teacher", avatar: "G" };
      }
    }

    if (!user) {
      throw new Error("Usuario o contraseña incorrectos");
    }

    const payload = {
      id: user.id,
      dni: user.dni,
      role: user.role as Role,
    };

    const token = jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        dni: user.dni,
        role: user.role,
        avatar: user.avatar,
      },
    };
  },

  async getCurrentUser(userId: string | number): Promise<Omit<IUser, "password"> | null> {
    const user = UserModel.users.find((u) => u.id === userId);
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      dni: user.dni,
      role: user.role,
      avatar: user.avatar,
    };
  },
};
