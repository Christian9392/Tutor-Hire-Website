
// export interface Admin {
//     admin_id: string;
//     user: {
//         username: string;
//         email: string;
//         join_date: string;
//     }
// }

// ----------------------------------------------------------

export interface User {
    user_id: string;
    username: string;
    email: string;
    join_date: string;
    is_blocked: boolean;
}

// export interface Admin {
//     admin_id: string;
//     user: {
//         username: string;
//         email: string;
//         join_date: string;
//         password_hashed: string;
//     };
// }
export interface Admin {
    admin_id: string;
    user: User;
}

// export interface Candidate {
//     candidate_id: string;
//     user: {
//         username: string;
//         email: string;
//         join_date: string;
//         password_hashed: string;
//     };
// }

export interface Candidate {
    candidate_id: string;
    user: User;
}

export interface Lecturer {
    lecturer_id: string;
    user: User;
    courses: Course[]
}

export interface Course {
    course_id: string;
    course_code: string;
    name: string;
    semester: number;
}

export interface ApplicationReview {
    selected: boolean;
}

export interface Application {
    application_id: string;
    candidate: Candidate;
    course: Course;
    applicationReviews: ApplicationReview[];
}

// ----------------------------------------------------------

// export interface Admin {
//     user_id: string;
//     username: string;
//     email: string;
//     join_date: string;
//     admin: {
//         admin_id: string;
//     }
// }

// export interface Candidate {
//     user_id: string;
//     username: string;
//     email: string;
//     join_date: string;
//     password_hashed: string;
//     candidate: {
//         candidate_id: string;
//     }
// }