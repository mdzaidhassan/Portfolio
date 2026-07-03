import { createContext, useContext, useState, useCallback } from "react";
import { api } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("zh_admin_token"));
  const [email, setEmail] = useState(() => localStorage.getItem("zh_admin_email"));

  const login = useCallback(async (loginEmail, password) => {
    const data = await api.post("/auth/login", { email: loginEmail, password });
    localStorage.setItem("zh_admin_token", data.token);
    localStorage.setItem("zh_admin_email", data.email);
    setToken(data.token);
    setEmail(data.email);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("zh_admin_token");
    localStorage.removeItem("zh_admin_email");
    setToken(null);
    setEmail(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, email, isAuthed: Boolean(token), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
