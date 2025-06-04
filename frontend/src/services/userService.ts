import axios from "axios";
import { User } from "../types/user";
import { RoleType } from "@/enums/RoleType";


const API_BASE_URL = "http://localhost:3001/api"

const userService = {
    getAllUsers: async (): Promise<User[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/user`);
        return data;
    },

    getUser: async (id: string): Promise<User> => {
        const { data } = await axios.get(`${API_BASE_URL}/user/${id}`);
        return data;
    },

    getUserDTO: async (id: string): Promise<User> => {
        const { data } = await axios.get(`${API_BASE_URL}/user/${id}/DTO`);
        return data;
    },

    getProfileDTO: async (id: string): Promise<User> => {
        const { data } = await axios.get(`${API_BASE_URL}/user/profile/${id}`);
        console.log("E", data)
        return data;
    },

    getUserIdByEmailAndPassword: async (email: string, password: string): Promise<{userId: number}> => {
        const { data } = await axios.post(`${API_BASE_URL}/user/sign-in`, {email, password})
        return data;
    },

    createUser: async (email: string, password: string, name: string, roleType: RoleType | ""): Promise<User> => {
        const { data } = await axios.post(`${API_BASE_URL}/user/create`, {email, password, name, roleType})
        return data;
    }
}

export default userService;