import React, { createContext, useContext, useEffect, useState } from "react";
import { Admin } from "../types/types";
import { adminService } from "../services/api";


interface AuthContextType {
  currentAdmin: Admin | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [currentAdmin, setCurrentAdmin] = useState<Admin | null>(null);


  const login = async (username: string, password: string): Promise<boolean> => {

    try {
        // authenticate user
        const data = await adminService.authenticateUser(username, password);
        console.log("SSS", currentAdmin)
        console.log("a", data)
        if (data) {
            setCurrentAdmin(data)
            console.log("e",data)
            return true;
        }
        setCurrentAdmin(null);
        return false;

        } catch (error) {
            console.error("Error finding user:", error);
            return false;
        }
    }

  function logout() {
    setCurrentAdmin(null)
  };

  return (
    <AuthContext.Provider value={{ currentAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
