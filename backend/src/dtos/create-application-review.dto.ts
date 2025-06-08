import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class CreateApplicationReviewDTO {
  @IsString()
  @IsNotEmpty()
  comment: string;

  @IsString()
  @IsNotEmpty()
  ranking: string;

  @IsBoolean()
  selected: boolean;

  @IsString()
  @IsNotEmpty()
  lecturer_id: string;

  @IsString()
  @IsNotEmpty()
  application_id: string;
}
