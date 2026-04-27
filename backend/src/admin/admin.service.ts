import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateStatusDto } from './dto/update-status.dto';
import { ReviewAnswerDto } from './dto/review-answer.dto';
import { CreateQuestionDto, UpdateQuestionDto } from './dto/question.dto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getCandidates(status?: string) {
    return this.prisma.user.findMany({
      where: { role: 'CANDIDATE' },
      include: {
        profile: true,
        attempts: { orderBy: { startedAt: 'desc' }, take: 1 },
        reviewed: { orderBy: { updatedAt: 'desc' }, take: 1 },
      },
    });
  }

  async getCandidate(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        attempts: {
          include: {
            answers: {
              include: { question: true },
              orderBy: { question: { order: 'asc' } },
            },
          },
          orderBy: { startedAt: 'desc' },
        },
        reviewed: { orderBy: { updatedAt: 'desc' } },
      },
    });
    if (!user) throw new NotFoundException('Candidate not found');
    const { passwordHash, ...safe } = user as any;
    return safe;
  }

  async updateStatus(candidateId: string, reviewerId: string, dto: UpdateStatusDto) {
    const existing = await this.prisma.candidateReview.findFirst({
      where: { userId: candidateId },
    });

    if (existing) {
      return this.prisma.candidateReview.update({
        where: { id: existing.id },
        data: { status: dto.status, notes: dto.notes, reviewerId },
      });
    }

    return this.prisma.candidateReview.create({
      data: { userId: candidateId, reviewerId, status: dto.status, notes: dto.notes },
    });
  }

  async reviewAnswer(answerId: string, dto: ReviewAnswerDto) {
    return this.prisma.answer.update({
      where: { id: answerId },
      data: { manualScore: dto.manualScore, reviewerComment: dto.reviewerComment },
    });
  }

  async getDashboardStats() {
    const [total, submitted, byStatus] = await Promise.all([
      this.prisma.user.count({ where: { role: 'CANDIDATE' } }),
      this.prisma.quizAttempt.count({ where: { status: 'SUBMITTED' } }),
      this.prisma.candidateReview.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
    ]);

    return { total, submitted, byStatus };
  }

  async getQuestions(quizId?: string) {
    return this.prisma.question.findMany({
      where: quizId ? { quizId } : undefined,
      orderBy: { order: 'asc' },
    });
  }

  async createQuestion(dto: CreateQuestionDto) {
    return this.prisma.question.create({ data: dto });
  }

  async updateQuestion(id: string, dto: UpdateQuestionDto) {
    return this.prisma.question.update({ where: { id }, data: dto });
  }

  async deleteQuestion(id: string) {
    return this.prisma.question.delete({ where: { id } });
  }

  async getQuizzes() {
    return this.prisma.quiz.findMany({ include: { _count: { select: { questions: true } } } });
  }

  async toggleQuiz(id: string, isActive: boolean) {
    if (isActive) {
      await this.prisma.quiz.updateMany({ where: { isActive: true }, data: { isActive: false } });
    }
    return this.prisma.quiz.update({ where: { id }, data: { isActive } });
  }
}
