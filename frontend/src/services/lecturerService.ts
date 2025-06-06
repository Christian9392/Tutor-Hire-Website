import axios from "axios";
import { Applicant } from "../types/applicant";
import { Course } from "../types/course";
import { ApplicationReview } from "../types/applicationReview";

const API_BASE_URL = 'http://localhost:3001/api';

const lecturerService = {
    getLecturerById: async (lecturerId: string): Promise<any> => {
        const { data } = await axios.get(`${API_BASE_URL}/lecturers/${lecturerId}`);
        return data;
    },
    
    getAssignedCourses: async (lecturerId: string): Promise<Course[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/lecturers/${lecturerId}/courses`);
        return data;
    },
    
    getApplicationsForCourse: async (lecturerId: string, courseId: string): Promise<Applicant[]> => {
         const { data } = await axios.get(`${API_BASE_URL}/lecturers/${lecturerId}/courses/${courseId}/applications`);
        return data;
        
    },

    filterApplications: async (lecturerId: string, filters: any) => {
        const { data } = await axios.get(`${API_BASE_URL}/lecturers/${lecturerId}/applications/filter`, {
            params: filters
        });
        return data;
    },

    updateApplicationReview: async (applicationId: string, reviewData: Partial<ApplicationReview>) => {
        const { data } = await axios.put(`${API_BASE_URL}/reviews/${applicationId}`, reviewData);
        return data; 
    }

};

export default lecturerService;