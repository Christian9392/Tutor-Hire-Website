// export interface ApplicationReview {
//     application_review_id: number;
//     application_id: string;
//     lecturer_id: number;
//     ranking: number;
//     comments: string;
//     selected: boolean;
// }

export interface ApplicationReview {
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
}