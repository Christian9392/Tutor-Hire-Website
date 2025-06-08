import {
  IsEnum,
  IsNotEmpty,
  IsString,
} from "class-validator";
import { CandidateType } from "../enums/CandidateType";

export class CreateApplicationReviewDTO {
  @IsString()
  @IsNotEmpty()
  user_id: string;

  @IsString()
  @IsNotEmpty()
  selectedCourse: string;

  @IsEnum(CandidateType)
  @IsNotEmpty()
  selectedRole: CandidateType;

  @IsString()
  @IsNotEmpty()
  previousRoles: string;

  @IsString()
  @IsNotEmpty()
  availability: string;

  @IsString()
  @IsNotEmpty()
  skills: string;

  @IsString()
  @IsNotEmpty()
  selectedAcademicCredentials: string;
}
