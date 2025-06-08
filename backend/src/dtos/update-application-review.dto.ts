import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class UpdateApplicationReviewDTO {
    @IsString()
    @IsNotEmpty()
    comment: string;

    @IsString()
    @IsNotEmpty()
    ranking: string;

    @IsBoolean()
    selected: boolean;
}
