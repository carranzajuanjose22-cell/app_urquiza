import { AdminUser } from "@/types";
import { ADMIN_USERS } from "@/data/mockData";
import { apiClient } from "./apiClient";

let inMemoryUsers = [...ADMIN_USERS];

export const usersService = {
  async getUsers(): Promise<AdminUser[]> {
    try {
      const data = await apiClient.get<AdminUser[]>("/users");
      if (Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Fallback
    }
    return inMemoryUsers;
  },

  async createUser(data: { name: string; dni: string; role: string }): Promise<AdminUser> {
    const newUser: AdminUser = {
      id: inMemoryUsers.length + 1,
      name: data.name,
      dni: data.dni,
      role: data.role,
    };
    inMemoryUsers.push(newUser);
    return newUser;
  },

  async deleteUser(id: number): Promise<boolean> {
    inMemoryUsers = inMemoryUsers.filter((u) => u.id !== id);
    return true;
  },
};
