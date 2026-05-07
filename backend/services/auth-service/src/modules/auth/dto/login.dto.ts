import { IsEmail, IsString, MinLength, IsOptional, Matches, ValidateIf } from 'class-validator';

export class LoginDto {
  @IsOptional()
  @IsEmail({}, { message: 'Invalid email address' })
  email?: string;

  @IsOptional()
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number' })
  phone?: string;

  @IsString()
  @MinLength(8)
  password!: string;
}
