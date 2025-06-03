import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "../types/user";
import userService from "@/services/userService";


interface AuthContextType {
  // user: number | null;
  user: User | null;
  // users: User[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // const [users, setUsers] = useState<User[]>([]);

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
    // fetchUsers();

    // Check for existing login
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


  const fetchUsers = async () => {
    try {
      const storedUsers = await userService.getAllUsers();
    } catch (error) {
      console.error("Error fetching users: ", error);
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      
      const response = await userService.getUserIdByEmailAndPassword(email, password);

      if (!response || !response.userId) {
        // console.error("User ID not found in response:", response);
        return false;
      }

      const userId = response.userId;
      const currentUser = await userService.getUserDTO(userId.toString());

      // console.log(currentUser);
      
      if(currentUser) {


        // const userDTO: Pick<User, 'id' | 'role'> = {
        //   id: currentUser,
        //   role: currentUser.role,
        // };
        console.log(user);
        setUser(currentUser);
        console.log(user);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        return true;
      }
      return false;

    } catch (error) {
        console.error("Error finding user:", error);
      return false;
    }
  }
  // const login = (email: string, password: string): boolean => {
    
  //   userService.getUserIdByEmailAndPassword(email, password)
  //   .then(response => {
  //     const userId = response.userId;
  //     if(userId) {
  //       setUser(userId);
  //       localStorage.setItem("currentUserId", userId.toString());
  //       return true;
  //     }
  //   }).catch (error => {
  //     console.error("Error finding user :", error)}
  // )};


  // function login(email: string, password: string) {
  //   const foundUser = users.find((user) => user.email === email && user.password === password)

  //   if (foundUser) {
  //     setUser(foundUser);
  //     localStorage.setItem("currentUser", JSON.stringify(foundUser));
  //     return true;
  //   }
  //   return false;
  // }

  function logout() {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    // <AuthContext.Provider value={{ user, users, login, logout }}>
    <AuthContext.Provider value={{ user, login, logout }}>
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
