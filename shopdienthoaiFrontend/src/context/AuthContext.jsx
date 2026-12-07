import apiClient from "../api/apiClient";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() =>
    Boolean(sessionStorage.getItem("jwtToken")),
  );
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!sessionStorage.getItem("jwtToken")) {
      return;
    }

    apiClient
      .get("/auth/me")
      .then(({ data }) => setUser(data))
      .catch((error) => {
        console.error("Không thể khôi phục thông tin tài khoản", error);
        setLoadError(
          error.response?.data?.message ||
            error.response?.data?.detail ||
            "Không thể tải thông tin tài khoản.",
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  function login(userData) {
    setUser(userData);
    setLoadError("");
  }

  function updateUser(userData) {
    setUser(userData);
    setLoadError("");
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, updateUser, isLoading, loadError }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth phải được dùng bên trong AuthProvider");
  }

  return context;
}
