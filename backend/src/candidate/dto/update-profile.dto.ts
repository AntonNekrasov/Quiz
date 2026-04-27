import { IsOptional, IsString } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional() @IsString() fullName?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() telegram?: string;
  @IsOptional() @IsString() linkedIn?: string;
  @IsOptional() @IsString() github?: string;
  @IsOptional() @IsString() university?: string;
  @IsOptional() @IsString() motivation?: string;
}
