import axios from "axios";
import { User } from "../types/user";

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
}

export default userService;