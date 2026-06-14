import api from "./axios";
import type { User } from "../types";

interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

interface MeResponse {
  success: boolean;
  data: User;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export const authApi = {
  /**
   * تسجيل الدخول
   */
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<AuthResponse>(
      "/auth/login",
      credentials
    );
    if (response.data.success && response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  /**
   * تسجيل مستخدم جديد
   */
  register: async (data: RegisterData) => {
    const response = await api.post<AuthResponse>(
      "/auth/register",
      data
    );
    if (response.data.success && response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  /**
   * تسجيل الخروج
   */
  logout: async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  },

  /**
   * جلب بيانات المستخدم الحالي
   */
  me: async () => {
    const response = await api.get<MeResponse>("/auth/me");
    return response.data;
  },
};