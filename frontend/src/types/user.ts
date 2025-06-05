
export interface User {
    user_id: string;
    type: "tutor" | "lab-assistant" | "lecturer" | "admin";
    name: string;
    email: string;
    roleInfo: string;
}
