import axios from "axios";
import { Application } from "../types/application"; 

const API_BASE_URL = "http://localhost:3001/api";

const applicationService = {
    createApplication: async ( user_id: string, selectedCourse: string, selectedRole: string, previousRoles: string, availability: string, skills: string, selectedAcademicCredentials: string): Promise<Application> => {
        const { data } = await axios.post(`${API_BASE_URL}/application/create`, {
            user_id, selectedCourse, selectedRole, previousRoles, availability, skills, selectedAcademicCredentials 
        });
        return data;
    },

    getAllApplications: async (): Promise<Application[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/application`);
        return data;
    },

    getApplication: async (id: string): Promise<Application> => {
        const { data } = await axios.get(`${API_BASE_URL}/application/${id}`);
        return data;
    },



    
};

export default applicationService;