import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { QuizService } from './quiz.service';
import { SaveAnswerDto } from './dto/answer.dto';

@UseGuards(JwtAuthGuard)
@Controller('quiz')
export class QuizController {
  constructor(private quiz: QuizService) {}

  @Get('active')
  getActive() {
    return this.quiz.getActive();
  }

  @Post(':quizId/start')
  start(@Request() req, @Param('quizId') quizId: string) {
    return this.quiz.startQuiz(req.user.id, quizId);
  }

  @Get('attempt/:attemptId')
  getAttempt(@Request() req, @Param('attemptId') attemptId: string) {
    return this.quiz.getAttempt(req.user.id, attemptId);
  }

  @Post('attempt/:attemptId/answer')
  saveAnswer(
    @Request() req,
    @Param('attemptId') attemptId: string,
    @Body() dto: SaveAnswerDto,
  ) {
    return this.quiz.saveAnswer(req.user.id, attemptId, dto);
  }

  @Post('attempt/:attemptId/submit')
  submit(@Request() req, @Param('attemptId') attemptId: string) {
    return this.quiz.submitAttempt(req.user.id, attemptId);
  }
}
