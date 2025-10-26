import React, { createContext, useContext, useState, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import api, { setAuthToken } from "../constants/api";

// نوع المستخدم
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

// شكل السياق
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<User>;
  register: (data: any) => Promise<User>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: async () => { throw new Error("login not implemented"); },
  register: async () => { throw new Error("register not implemented"); },
  logout: async () => { throw new Error("logout not implemented"); },
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // تحميل التوكن من SecureStore عند بدء التطبيق
  useEffect(() => {
    (async () => {
      const storedToken = await SecureStore.getItemAsync("token");
      if (storedToken) {
        setAuthToken(storedToken);
        try {
          const res = await api.get("/auth/me");
          setUser(res.data);
          setToken(storedToken);
        } catch {
          await SecureStore.deleteItemAsync("token");
          setToken(null);
          setUser(null);
        }
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    const { token, user } = res.data;

    setAuthToken(token);
    setUser(user);
    setToken(token);
    await SecureStore.setItemAsync("token", token);

    return user;
  };

  // دالة إنشاء حساب جديد
  const register = async (data: any) => {
    const res = await api.post("/auth/register", data);
    const { token, user } = res.data;

    setAuthToken(token);
    setUser(user);
    setToken(token);
    await SecureStore.setItemAsync("token", token);

    return user;
  };

  // دالة تسجيل الخروج
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {} // تجاهل الأخطاء
    setUser(null);
    setToken(null);
    setAuthToken(undefined);
    await SecureStore.deleteItemAsync("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// هوك جاهز للاستخدام في أي مكون
export const useAuth = () => useContext(AuthContext);
