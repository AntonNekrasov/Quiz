import {
  Controller,
  Get,
  Patch,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { AdminService } from './admin.service';
import { UpdateStatusDto } from './dto/update-status.dto';
import { ReviewAnswerDto } from './dto/review-answer.dto';
import { CreateQuestionDto, UpdateQuestionDto } from './dto/question.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(private admin: AdminService) {}

  @Get('dashboard')
  dashboard() {
    return this.admin.getDashboardStats();
  }

  @Get('candidates')
  getCandidates(@Query('status') status?: string) {
    return this.admin.getCandidates(status);
  }

  @Get('candidates/:id')
  getCandidate(@Param('id') id: string) {
    return this.admin.getCandidate(id);
  }

  @Patch('candidates/:id/status')
  updateStatus(
    @Param('id') id: string,
    @Request() req,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.admin.updateStatus(id, req.user.id, dto);
  }

  @Patch('answers/:answerId/review')
  reviewAnswer(@Param('answerId') answerId: string, @Body() dto: ReviewAnswerDto) {
    return this.admin.reviewAnswer(answerId, dto);
  }

  @Get('questions')
  getQuestions(@Query('quizId') quizId?: string) {
    return this.admin.getQuestions(quizId);
  }

  @Post('questions')
  createQuestion(@Body() dto: CreateQuestionDto) {
    return this.admin.createQuestion(dto);
  }

  @Put('questions/:id')
  updateQuestion(@Param('id') id: string, @Body() dto: UpdateQuestionDto) {
    return this.admin.updateQuestion(id, dto);
  }

  @Delete('questions/:id')
  deleteQuestion(@Param('id') id: string) {
    return this.admin.deleteQuestion(id);
  }

  @Get('quizzes')
  getQuizzes() {
    return this.admin.getQuizzes();
  }

  @Patch('quizzes/:id/toggle')
  toggleQuiz(@Param('id') id: string, @Body('isActive') isActive: boolean) {
    return this.admin.toggleQuiz(id, isActive);
  }
}
