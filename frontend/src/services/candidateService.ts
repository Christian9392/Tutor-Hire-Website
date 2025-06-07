import axios from "axios";
import { Applicant } from "../types/applicant";
import { Course } from "../types/course";

const API_BASE_URL = "http://localhost:3001/api";

const candidateService = {
    getAvailableCourses: async (): Promise<Course[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/courses`);
        return data;
    },

    submitApplication: async (application: Omit<Applicant, 'applicantId'>): Promise<Applicant> => {
        const { data } = await axios.post(`${API_BASE_URL}/candidates/applications`, application);
        return data;
    },

    getCandidateApplications: async (candidateId: number): Promise<Applicant[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/applications/candidate/${candidateId}`);
        return data;
    },

}

export default candidateService;