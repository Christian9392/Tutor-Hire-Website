
export interface UserData {
    user_id: number;
    userRole: string;
    is_blocked: boolean;
}

export interface ProfileData {
    user_id: number
    username: string,
    email: string;
    joinDate: Date;
    userRole: string;
}
