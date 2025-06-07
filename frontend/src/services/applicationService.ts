import axios from "axios";
import { Application } from "../types/application"; // Assuming this type is correct

const API_BASE_URL = "http://localhost:3001/api";

const applicationService = {
    createApplication: async (
        user_id: string,
        selectedCourse: string,
        // CHANGE THESE PARAMETER NAMES TO MATCH BACKEND'S EXPECTATIONS (camelCase)
        selectedRole: string, // Changed from role_type
        previousRoles: string, // Changed from previous_roles
        availability: string,
        skills: string,
        selectedAcademicCredentials: string // Changed from academic_credentials
    ): Promise<Application> => {
        const { data } = await axios.post(`${API_BASE_URL}/application/create`, {
            user_id,
            selectedCourse,
            // SEND THESE PROPERTIES WITH THE CORRECT CAMELCASE NAMES
            selectedRole, // Changed from role_type
            previousRoles, // Changed from previous_roles
            availability,
            skills,
            selectedAcademicCredentials // Changed from academic_credentials
        });
        return data;
    },
    // ... rest of your service methods
};

export default applicationService;