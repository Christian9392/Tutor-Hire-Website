import axios from "axios";
import { ApplicationReview } from "../types/applicationReview"; 

const API_BASE_URL = "http://localhost:3001/api";

const applicationReviewService = {

    getApplicationReview: async (id: string): Promise<ApplicationReview> => {
        const { data } = await axios.get(`${API_BASE_URL}/application-review/${id}`);
        return data;
    },

    deleteApplicationReview: async (id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/application-review/${id}`);
  },

    updateApplicationReview: async (
        id: string,
        applicationReview: {comment: string,
        ranking: string,
        selected: boolean,
        }
    ): Promise<ApplicationReview> => {
        const { data } = await axios.put(`${API_BASE_URL}/application-review/${id}`, applicationReview);
        return data;
    },

    createApplicationReview: async (
            applicationReview: {comment: string,
        ranking: string,
        selected: boolean,
        lecturer_id: string | undefined,
        application_id: string | string[] | undefined
        }
    ): Promise<void> => {
        await axios.post(`${API_BASE_URL}/application-review`, applicationReview);
    },





    
};

export default applicationReviewService;