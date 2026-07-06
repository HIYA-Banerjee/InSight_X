import { IsEmail, IsString, MinLength, MaxLength, IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class RegisterDto {
  @ApiProperty({ example: "Jane Doe" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @ApiProperty({ example: "jane@acme.com" })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: "SuperSecret123!" })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password!: string;

  @ApiProperty({ example: "Acme Corp" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  organizationName!: string;
}

export class LoginDto {
  @ApiProperty({ example: "jane@acme.com" })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: "SuperSecret123!" })
  @IsString()
  @MinLength(1)
  password!: string;
}

export class RefreshTokenDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  refreshToken!: string;
}
