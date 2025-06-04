import axios from "axios";
import { ProfileDTO, UserDTO } from "../types/user";


const API_BASE_URL = "http://localhost:3001/api"

const userService = {
    getAllUsers: async (): Promise<UserDTO[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/user`);
        return data;
    },

    getUser: async (id: string): Promise<UserDTO> => {
        const { data } = await axios.get(`${API_BASE_URL}/user/${id}`);
        return data;
    },

    getProfileDTO: async (id: string): Promise<ProfileDTO> => {
        const { data } = await axios.get(`${API_BASE_URL}/user/profile/${id}`);
        console.log("E", data)
        return data;
    },

    getUserIdByEmailAndPassword: async (email: string, password: string): Promise<{userId: number}> => {
        const { data } = await axios.post(`${API_BASE_URL}/user/sign-in`, {email, password})
        return data;
    },

    createUser: async (email: string, password: string, name: string, roleType: string): Promise<UserDTO> => {
        const { data } = await axios.post(`${API_BASE_URL}/user/create`, {email, password, name, roleType})
        return data;
    }
}

export default userService;