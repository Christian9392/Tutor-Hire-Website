import axios from "axios";
import { User } from "../types/user";

enum CandidateType {
    TUTOR = "Tutor",
    LAB_ASSISTANT = "Lab Assistant",
}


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

    getUserIdByEmailAndPassword: async (email: string, password: string): Promise<{userId: number}> => {
        const { data } = await axios.post(`${API_BASE_URL}/user/sign-in`, {email, password})
        return data;
    },

    createUser: async (email: string, password: string, name: string, roleType: CandidateType): Promise<User> => {
        const { data } = await axios.post(`${API_BASE_URL}/user/create`, {email, password, name, roleType})
        return data;
    }
}

export default userService;