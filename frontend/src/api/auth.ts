// api/auth.ts
import api from "./axios";
import type {  
  LoginCredentials, 
  RegisterData, 
  AuthResponse,
  MeResponse 
} from "../types";  // ✅ استيراد من types

export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<AuthResponse>("/auth/login", credentials);
    if (response.data.success && response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  register: async (data: RegisterData) => {
    const response = await api.post<AuthResponse>("/auth/register", data);
    if (response.data.success && response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  },

  me: async () => {
    const response = await api.get<MeResponse>("/auth/me");
    return response.data;
  },
};