import { Applicant, ApplicantList } from "../types/applicant";
import { Course, CourseList } from "../types/course";

const API_BASE_URL = 'http://localhost:3000/api';

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

export const api = {
  // Courses
  getCourses: async (): Promise<Course[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/courses`);
      return handleResponse(response);
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Return sample data if API fails (for development)
      return Promise.resolve(CourseList);
    }
  },

  // Applicants
  getApplicants: async (): Promise<Applicant[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/candidates`);
      const candidates = await handleResponse(response);
      // Transform candidates to match Applicant type if needed
      return candidates.map((c: any) => ({
        ...c,
        applicantID: c.candidate_id?.toString() || '',
        tutorName: c.user?.name || '',
        tutorID: c.user?.user_id?.toString() || '',
        tutorEmail: c.user?.email || '',
        // Add other necessary transformations
      }));
    } catch (error) {
      console.error('Error fetching applicants:', error);
      return Promise.resolve(ApplicantList);
    }
  },

  createApplicant: async (applicant: Omit<Applicant, 'applicantID'>): Promise<Applicant> => {
    try {
      const response = await fetch(`${API_BASE_URL}/candidates`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: {
            name: applicant.tutorName,
            email: applicant.tutorEmail,
            // Add other user fields as needed
          },
          courseCode: applicant.courseCode,
          roleType: applicant.roleType,
          previousRoles: applicant.previousRoles,
          availability: applicant.availability,
          skills: applicant.skills,
          academicCredentials: applicant.academicCredentials,
        }),
      });
      return handleResponse(response);
    } catch (error) {
      console.error('Error creating applicant:', error);
      throw error;
    }
  },

  updateApplicant: async (id: string, updates: Partial<Applicant>): Promise<Applicant> => {
    try {
      const response = await fetch(`${API_BASE_URL}/candidates/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      return handleResponse(response);
    } catch (error) {
      console.error('Error updating applicant:', error);
      throw error;
    }
  },

  // Lecturers
  getLecturers: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/lecturers`);
      return handleResponse(response);
    } catch (error) {
      console.error('Error fetching lecturers:', error);
      return [];
    }
  },
};
