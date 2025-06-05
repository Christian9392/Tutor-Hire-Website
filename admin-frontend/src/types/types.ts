
// export interface Admin {
//     admin_id: string;
//     user: {
//         username: string;
//         email: string;
//         join_date: string;
//     }
// }

export interface Admin {
    user_id: string;
    username: string;
    email: string
    join_date: string;
    admin: {
        admin_id: string;
    }
}