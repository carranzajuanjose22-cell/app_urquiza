import { User, Role } from "@/types";
import { DEMO_USERS } from "@/data/mockData";
import { apiClient } from "./apiClient";

export interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  async login(dni: string, password?: string): Promise<AuthResponse> {
    try {
      // Intentar login con la API backend
      const res = await apiClient.post<AuthResponse>("/auth/login", { dni, password });
      if (res && res.token) {
        localStorage.setItem("urquiza_auth_token", res.token);
        localStorage.setItem("urquiza_user", JSON.stringify(res.user));
        return res;
      }
    } catch {
      // Fallback a modo demo local
      console.info("[AuthService] Usando autenticación demo local.");
    }

    // Modo Demo
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (dni === "admin") {
          const user = DEMO_USERS.admin;
          const mockRes = { token: "demo-jwt-token-admin", user };
          localStorage.setItem("urquiza_auth_token", mockRes.token);
          localStorage.setItem("urquiza_user", JSON.stringify(user));
          resolve(mockRes);
        } else if (dni === "12345678" || dni === "28445112") {
          const user = DEMO_USERS.teacher;
          const mockRes = { token: "demo-jwt-token-teacher", user };
          localStorage.setItem("urquiza_auth_token", mockRes.token);
          localStorage.setItem("urquiza_user", JSON.stringify(user));
          resolve(mockRes);
        } else {
          reject(new Error("Usuario o contraseña incorrectos."));
        }
      }, 500);
    });
  },

  logout(): void {
    localStorage.removeItem("urquiza_auth_token");
    localStorage.removeItem("urquiza_user");
  },

  getStoredUser(): User | null {
    try {
      const stored = localStorage.getItem("urquiza_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  },

  getStoredToken(): string | null {
    return localStorage.getItem("urquiza_auth_token");
  },
};
