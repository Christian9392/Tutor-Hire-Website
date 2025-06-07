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

export interface Application {
    application_id: string;
    candidate_id: string;
    role_type: string;
    previous_roles: string;
    availability: string;
    skills: string;
    academic_credentials: string;
}