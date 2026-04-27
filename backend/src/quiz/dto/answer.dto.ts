import { IsString } from 'class-validator';

export class SaveAnswerDto {
  @IsString()
  questionId: string;

  answerJson: any;
}
