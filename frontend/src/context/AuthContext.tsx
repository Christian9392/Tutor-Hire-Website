import React, { createContext, useContext, useEffect, useState } from "react";
import { UserData } from "../types/user";
import userService from "@/services/userService";


interface AuthContextType {
  // user: number | null;
  currentUser: UserData | null;
  // users: User[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);

  //fetch current user upon mount
  useEffect(() => {

    // Check for existing login
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);


  const login = async (username: string, password: string): Promise<boolean> => {

    try {
      
      // Find user ID from form email and password
      const response = await userService.getUserIdByUsernameAndPassword(username, password);
      if (!response || !response.userId) {
        return false;
      }

      // Get user Role and Info
      const userId = response.userId;
      const currentUser = await userService.getUser(userId.toString());
      
      if(currentUser) {
        setCurrentUser(currentUser);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        return true;
      }
      return false;

    } catch (error) {
        console.error("Error finding user:", error);
      return false;
    }
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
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
