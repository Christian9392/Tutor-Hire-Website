import axios from "axios";
import { Applicant } from "../types/applicant";

const API_BASE_URL = "http://localhost:3001/api"

const applicationService = {
    createApplication: async (applicant: Applicant): Promise<Applicant> => {
        const { data } = await axios.post(`${API_BASE_URL}/applications`, applicant);
        return data;
    },

    getApplicationsByCandidate: async (candidateId: string): Promise<any> => {
        const { data } = await axios.get(`${API_BASE_URL}/applications/candidate/${candidateId}`);
        return data;
    },

    updateApplication: async (id: string, updates: Partial<Applicant>) => {
        const { data } = await axios.put(`${API_BASE_URL}/applications/${id}`, updates);
        return data;
    }
};

export default applicationService;
