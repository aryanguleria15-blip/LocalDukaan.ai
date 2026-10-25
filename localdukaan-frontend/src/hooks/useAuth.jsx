import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import api, { apiMessage } from "@/services/api";

const AuthContext = createContext(null);

const TOKEN_KEY = "localdukaan-token";
const USER_KEY = "localdukaan-user";

const readUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => readUser());
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Persist whenever state changes
  useEffect(() => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      if (!token) {
        if (!cancelled) setIsInitializing(false);
        return;
      }

      try {
        const { data } = await api.get("/users/me");
        if (!cancelled) setUser(data.user);
      } catch {
        if (!cancelled) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (!cancelled) setIsInitializing(false);
      }
    };

    void restoreSession();
    return () => { cancelled = true; };
  }, [token]);

  useEffect(() => {
    const clearSession = () => {
      setToken(null);
      setUser(null);
      setIsInitializing(false);
    };

    window.addEventListener("localdukaan:auth-expired", clearSession);
    return () => window.removeEventListener("localdukaan:auth-expired", clearSession);
  }, []);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (error) {
      return { success: false, message: apiMessage(error, "Invalid email or password") };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (error) {
      return { success: false, message: apiMessage(error, "Unable to create account") };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try { await api.post("/auth/logout"); } catch { /* ignore */ }
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = Boolean(token && user && user.isActive !== false);
  const isAdmin = user?.role === "admin";
  const isSeller = user?.role === "seller" || user?.role === "admin";
  const isUser = user?.role === "user";
  const isDelivery = user?.role === "delivery";

  const value = useMemo(() => ({
    user,
    token,
    loading,
    isInitializing,
    isAuthenticated,
    isAdmin,
    isSeller,
    isUser,
    isDelivery,
    login,
    register,
    logout,
    setUser,
  }), [user, token, loading, isInitializing, isAuthenticated, isAdmin, isSeller, isUser, isDelivery, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
