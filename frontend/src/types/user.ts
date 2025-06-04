
export interface UserDTO {
    user_id: number;
    userRole: string;
}

export interface ProfileDTO {
    user_id: number
    email: string;
    joinDate: Date;
    name: string,
    userRole: string;
}
