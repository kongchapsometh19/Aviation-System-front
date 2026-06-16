import React, { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("caams_token");
    const savedUser = localStorage.getItem("caams_user");
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // បាញ់ទៅកាន់ផ្លូវស្អាតបាត: baseURL + v1/auth/login
      const response = await api.post("v1/auth/login", { email, password });
      const { access_token, user: userData } = response.data.data;

      localStorage.setItem("caams_token", access_token);
      localStorage.setItem("caams_user", JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (error) {
      // ចាប់យកសារពិតប្រាកដដែលហូរចេញពី Laravel Validator
      const message =
        error.response?.data?.message || "Invalid academic credentials.";
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      await api.post("v1/auth/logout");
    } catch (err) {
      console.error("Session terminated via client cleanup.");
    } finally {
      // បោសសម្អាត LocalStorage ទោះបីជា API បរាជ័យឬជោគជ័យក៏ដោយ
      localStorage.removeItem("caams_token");
      localStorage.removeItem("caams_user");
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
