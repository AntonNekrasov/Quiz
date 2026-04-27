import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { QuestionType, Category, Difficulty } from '@prisma/client';

export class CreateQuestionDto {
  @IsString()
  quizId: string;

  @IsEnum(QuestionType)
  type: QuestionType;

  @IsEnum(Category)
  category: Category;

  @IsEnum(Difficulty)
  @IsOptional()
  difficulty?: Difficulty;

  @IsString()
  text: string;

  @IsOptional()
  optionsJson?: any;

  @IsOptional()
  correctAnswerJson?: any;

  @IsInt()
  @Min(1)
  points: number;

  @IsInt()
  @IsOptional()
  order?: number;
}

export class UpdateQuestionDto {
  @IsString()
  @IsOptional()
  text?: string;

  @IsOptional()
  optionsJson?: any;

  @IsOptional()
  correctAnswerJson?: any;

  @IsInt()
  @Min(1)
  @IsOptional()
  points?: number;

  @IsInt()
  @IsOptional()
  order?: number;
}
