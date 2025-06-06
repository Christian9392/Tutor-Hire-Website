import React, { createContext, useContext, useEffect, useState } from "react";
import { UserData } from "../types/user";
import userService from "@/services/userService";


interface AuthContextType {
  // user: number | null;
  currentUser: UserData | null;
  // users: User[];
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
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


  const login = async (username: string, password: string): Promise<{ success: boolean; message: string }> => {

    try {
      
      // Find user ID from form email and password
      const response = await userService.getUserIdByUsernameAndPassword(username, password);
      if (!response || !response.userId) {
        return { success: false, message: "Invalid username or password." };
      }

      // Get user Role and Info
      const userId = response.userId;
      const currentUser = await userService.getUser(userId.toString());
      
      if (currentUser) {

        // If account is blocked
        if (currentUser.is_blocked) {
          return { success: false, message: "This account is blocked. Please contact an admin." };
        }

        // Else, set current user 
        setCurrentUser(currentUser);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        return { success: true, message: "" };
      }

      return { success: false, message: "User not found." };
    } catch (error) {
        console.error("Error finding user:", error);
      return { success: false, message: "An error occurred. Please try again later." };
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
