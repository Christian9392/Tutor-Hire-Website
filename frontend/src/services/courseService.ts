import axios from "axios";
import { Course } from "../types/course";

const API_BASE_URL = 'http://localhost:3001/api';

const courseService = {
    // Get course by ID
    getCourseById: async (courseId: string): Promise<Course> => {
        const { data } = await axios.get(`${API_BASE_URL}/courses/${courseId}`);
        return data;
    },
    
    // Get all courses
    getAllCourses: async (): Promise<Course[]> => {
        const { data } = await axios.get(`${API_BASE_URL}/course`);
        return data;
    },

};

export default courseService;
