import React, { createContext, useContext, useEffect, useState } from "react";
import { Admin } from "../types/types";
import { adminService } from "../services/api";

interface AuthContextType {
  currentAdmin: Admin | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentAdmin, setCurrentAdmin] = useState<Admin | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  //fetch current user upon mount
  useEffect(() => {
    // Check for existing login
    const storedUser = localStorage.getItem("currentAdmin");
    setCurrentAdmin(storedUser ? JSON.parse(storedUser) : null);
    setIsLoading(false);
  }, []);
  
  // authenticate admin
  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      
      // fetch admin
      const admin = await adminService.authenticateAdmin(username, password);

      if (admin) {
        setCurrentAdmin(admin);
        localStorage.setItem("currentAdmin", JSON.stringify(admin));
        return true;
      }
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
    logout();
    return false;
  };

  const logout = () => {
    setCurrentAdmin(null);
    localStorage.removeItem("currentAdmin");
  };

  return (
    <AuthContext.Provider value={{ currentAdmin, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
