import React, { createContext, useContext, useEffect, useState } from "react";
import { User, UserList } from "../types/user";
import userService from "@/services/userService";


interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  //fetch all users from database upon mount
  useEffect(() => {
    // // Initialize users from localStorage or use defaults
    // const storedUsers = localStorage.getItem("userList");
    // if (!storedUsers) {
    //   localStorage.setItem("users", JSON.stringify(UserList));
    //   setUsers(UserList);
    // } else {
    //   setUsers(JSON.parse(storedUsers));
    // }
    fetchUsers();

    // Check for existing login
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


  const fetchUsers = async () => {
    try {
      const storedUsers = await userService.getAllUsers();
      setUsers(storedUsers);
    } catch (error) {
      console.error("Error fetching users: ", error);
    }
  }


  function login(email: string, password: string) {
    const foundUser = users.find((user) => user.email === email && user.password === password)

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return true;
    }
    return false;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, users, login, logout }}>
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
