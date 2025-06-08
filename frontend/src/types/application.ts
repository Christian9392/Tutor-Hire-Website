// export interface ApplicationResponse {
//     applicationId: string;
//     roleType: string;
//     previousRoles: string;
//     availability: string;
//     skills: string;
//     academicCredentials: string;
//     candidate: {
//         candidateId: number;
//         user: {
//             name: string;
//             email: string;
//         }
//     };
//     course: {
//         courseId: number;
//         courseCode: string;
//         courseName: string;
//     };
// }

// export interface Application {
//     application_id: string;
//     candidate_id: string;
//     course_id: string;
//     role_type: string;
//     previous_roles: string;
//     availability: string;
//     skills: string;
//     academic_credentials: string;
// }

export interface Application {
    application_id: number;
    role_type: string;
    previous_roles: string; 
    availability: string;
    skills: string;
    academic_credentials: string;
    
    candidate: {
        candidate_id: number;
        user: {
            username: string;
            email: string;
        };
    };

    course: {
        course_code: string;
        course_id: number;
        name: string; 
    };

    applicationReviews: [{
        application_review_id: number;
        selected: boolean;
        ranking: string;
        comment: string;
        lecturer: {
            lecturer_id: number;
            user: {
                user_id: number;
                username: string;
            }
        };
    }]
}