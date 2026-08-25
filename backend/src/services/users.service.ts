import { UserModel } from "../models/user.model.js";
import { IUser, Role } from "../types/index.js";

export const UsersService = {
  async getAll(): Promise<Omit<IUser, "password">[]> {
    return UserModel.users.map(({ password: _, ...user }) => user);
  },

  async getById(id: number | string): Promise<Omit<IUser, "password"> | undefined> {
    const user = UserModel.users.find((u) => u.id === Number(id) || u.id === id);
    if (!user) return undefined;
    const { password: _, ...safeUser } = user;
    return safeUser;
  },

  async create(data: { name: string; dni: string; role: Role; email?: string }): Promise<Omit<IUser, "password">> {
    const newUser: IUser = {
      id: UserModel.users.length + 1,
      name: data.name,
      dni: data.dni,
      role: data.role,
      email: data.email,
      avatar: data.name.charAt(0).toUpperCase(),
      createdAt: new Date(),
    };

    UserModel.users.push(newUser);
    const { password: _, ...safeUser } = newUser;
    return safeUser;
  },

  async update(id: number | string, data: Partial<IUser>): Promise<Omit<IUser, "password"> | undefined> {
    const userIndex = UserModel.users.findIndex((u) => u.id === Number(id) || u.id === id);
    if (userIndex === -1) return undefined;

    UserModel.users[userIndex] = {
      ...UserModel.users[userIndex],
      ...data,
      updatedAt: new Date(),
    };

    const { password: _, ...safeUser } = UserModel.users[userIndex];
    return safeUser;
  },

  async delete(id: number | string): Promise<boolean> {
    const initialLen = UserModel.users.length;
    UserModel.users = UserModel.users.filter((u) => u.id !== Number(id) && u.id !== id);
    return UserModel.users.length < initialLen;
  },
};
