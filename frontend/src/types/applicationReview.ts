export interface ApplicationReview {
    application_review_id: number;
    application_id: string;
    lecturer_id: number;
    ranking: number;
    comments: string;
    selected: boolean;
}