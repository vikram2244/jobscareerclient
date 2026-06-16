import React, { createContext, useContext, useEffect, useState } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

 const login = async (email, password) => {
  try {
    const userData = await authAPI.login({ email, password });
    setUser(userData);
    
    // Auto-redirect based on role
    if (userData.role === "admin" || userData.role === "ADMIN") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/";
    }
    
    return userData;
  } catch (error) {
    throw error;
  }
};

  const register = async (name, email, password) => {
    try {
      const userData = await authAPI.register({ name, email, password });
      setUser(userData);
      return userData;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
  try {
    await authAPI.logout();
  } catch (error) {
    console.error("Logout API error:", error);
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }
};

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);