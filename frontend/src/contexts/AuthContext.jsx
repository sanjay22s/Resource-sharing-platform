import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext();

const loadStoredValue = (key) =>
  localStorage.getItem(key) || sessionStorage.getItem(key) || "";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored =
      localStorage.getItem("campushub_user") ||
      sessionStorage.getItem("campushub_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => loadStoredValue("campushub_token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    }
  }, [token]);

  const storeSession = (userData, tokenValue, rememberMe = false) => {
    setUser(userData);
    setToken(tokenValue);
    if (rememberMe) {
      localStorage.setItem("campushub_user", JSON.stringify(userData));
      localStorage.setItem("campushub_token", tokenValue);
      sessionStorage.removeItem("campushub_user");
      sessionStorage.removeItem("campushub_token");
    } else {
      sessionStorage.setItem("campushub_user", JSON.stringify(userData));
      sessionStorage.setItem("campushub_token", tokenValue);
      localStorage.removeItem("campushub_user");
      localStorage.removeItem("campushub_token");
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/login", credentials);
      storeSession(
        response.data.user,
        response.data.token,
        credentials.rememberMe,
      );
      return response;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (data) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/signup", data);
      storeSession(response.data.user, response.data.token, true);
      return response;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("campushub_user");
    localStorage.removeItem("campushub_token");
    sessionStorage.removeItem("campushub_user");
    sessionStorage.removeItem("campushub_token");
    delete api.defaults.headers.common.Authorization;
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
