import { IsEmail, IsIn, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class CreateUserDTO {

    @IsString()
    @IsNotEmpty()
    @MinLength(0)
    @MaxLength(20)
    @Matches(/^[A-Za-z0-9\s]+$/)
    username: string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)
    password: string;

    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @IsIn(["Candidate", "Lecturer", "Admin"])
    roleType: string;
}
