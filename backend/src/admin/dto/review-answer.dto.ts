import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class ReviewAnswerDto {
  @IsInt()
  @Min(0)
  manualScore: number;

  @IsOptional()
  @IsString()
  reviewerComment?: string;
}
