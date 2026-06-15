// context/AuthContext.tsx
import { createContext, useState, useEffect, useContext, ReactNode, useCallback } from "react";
import { authApi } from "../api/auth";
import type { User } from "../types";  

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  register: (data: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
  error: string | null;
  clearError: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType>(null!);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [initialCheckDone, setInitialCheckDone] = useState(false);

  const isAuthenticated = !!token && !!user;

  //  جلب المستخدم مرة واحدة فقط عند التحميل
  useEffect(() => {
    let cancelled = false;

    const fetchUser = async () => {
      const savedToken = localStorage.getItem("token");

      if (!savedToken) {
        if (!cancelled) {
          setInitialCheckDone(true);
          setIsLoading(false);
        }
        return;
      }

      try {
        const response = await authApi.me();
        if (!cancelled) {
          if (response.success) {
            setUser(response.data);
          } else {
            localStorage.removeItem("token");
            setToken(null);
          }
        }
      } catch {
        if (!cancelled) {
          localStorage.removeItem("token");
          setToken(null);
        }
      } finally {
        if (!cancelled) {
          setInitialCheckDone(true);
          setIsLoading(false);
        }
      }
    };

    fetchUser();
    return () => { cancelled = true; };
  }, []);

  const login = useCallback(async (credentials: { email: string; password: string }) => {
    setError(null);
    setIsLoading(true);
    try {
      const response = await authApi.login(credentials);
      if (response.success) {
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        setToken(response.data.token);
        //  لا حاجة لـ return - finally سيتولى setIsLoading
      } else {
        setError(response.message || "فشل تسجيل الدخول");
        throw new Error(response.message);
      }
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || "فشل الاتصال بالخادم";
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (data: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }) => {
    setError(null);
    setIsLoading(true);
    try {
      const response = await authApi.register(data);
      if (response.success) {
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        setToken(response.data.token);
      } else {
        setError(response.message || "فشل إنشاء الحساب");
        throw new Error(response.message);
      }
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || "فشل الاتصال بالخادم";
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authApi.logout();
    setUser(null);
    setToken(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        register,
        logout,
        error,
        clearError,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};