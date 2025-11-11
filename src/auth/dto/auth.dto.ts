import {
  IsEmail,
  IsNotEmpty,
} from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email tidak valid' })
  @IsNotEmpty({ message: 'Email Wajib Diisi' })
  email: string;

  @IsNotEmpty({message: "Password Wajib Diisi!"})
  password: string;
}
