export interface ApplicationResponse {
    applicationId: string;
    roleType: string;
    previousRoles: string;
    availability: string;
    skills: string;
    academicCredentials: string;
    candidate: {
        candidateId: number;
        user: {
            name: string;
            email: string;
        }
    };
    course: {
        courseId: number;
        courseCode: string;
        courseName: string;
    };
}