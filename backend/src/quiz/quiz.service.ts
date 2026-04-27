import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SaveAnswerDto } from './dto/answer.dto';

@Injectable()
export class QuizService {
  constructor(private prisma: PrismaService) {}

  async getActive() {
    const quiz = await this.prisma.quiz.findFirst({
      where: { isActive: true },
      include: { questions: { orderBy: { order: 'asc' } } },
    });
    if (!quiz) throw new NotFoundException('No active quiz');
    return quiz;
  }

  async startQuiz(userId: string, quizId: string) {
    const existing = await this.prisma.quizAttempt.findFirst({
      where: { userId, quizId },
    });
    if (existing) throw new BadRequestException('Quiz already started');

    return this.prisma.quizAttempt.create({
      data: { userId, quizId, status: 'IN_PROGRESS' },
      include: {
        quiz: { include: { questions: { orderBy: { order: 'asc' } } } },
      },
    });
  }

  async getAttempt(userId: string, attemptId: string) {
    const attempt = await this.prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: {
        quiz: { include: { questions: { orderBy: { order: 'asc' } } } },
        answers: true,
      },
    });
    if (!attempt) throw new NotFoundException('Attempt not found');
    if (attempt.userId !== userId) throw new ForbiddenException();
    return attempt;
  }

  async saveAnswer(userId: string, attemptId: string, dto: SaveAnswerDto) {
    const attempt = await this.prisma.quizAttempt.findUnique({ where: { id: attemptId } });
    if (!attempt) throw new NotFoundException('Attempt not found');
    if (attempt.userId !== userId) throw new ForbiddenException();
    if (attempt.status !== 'IN_PROGRESS') throw new BadRequestException('Attempt already closed');

    const question = await this.prisma.question.findUnique({ where: { id: dto.questionId } });
    if (!question) throw new NotFoundException('Question not found');

    let isCorrect: boolean | null = null;
    let score: number | null = null;

    if (
      question.type === 'SINGLE_CHOICE' &&
      question.correctAnswerJson !== null &&
      question.correctAnswerJson !== undefined
    ) {
      isCorrect = dto.answerJson === question.correctAnswerJson;
      score = isCorrect ? question.points : 0;
    } else if (question.type === 'MULTIPLE_CHOICE' && Array.isArray(question.correctAnswerJson)) {
      const correct = question.correctAnswerJson as string[];
      const given = Array.isArray(dto.answerJson) ? (dto.answerJson as string[]) : [];
      isCorrect =
        correct.length === given.length && correct.every((c) => given.includes(c));
      score = isCorrect ? question.points : 0;
    }

    return this.prisma.answer.upsert({
      where: { attemptId_questionId: { attemptId, questionId: dto.questionId } },
      create: {
        attemptId,
        questionId: dto.questionId,
        answerJson: dto.answerJson,
        isCorrect,
        score,
      },
      update: { answerJson: dto.answerJson, isCorrect, score },
    });
  }

  async submitAttempt(userId: string, attemptId: string) {
    const attempt = await this.prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: { answers: { include: { question: true } } },
    });
    if (!attempt) throw new NotFoundException('Attempt not found');
    if (attempt.userId !== userId) throw new ForbiddenException();
    if (attempt.status !== 'IN_PROGRESS') throw new BadRequestException('Attempt already closed');

    const scoreByCategory: Record<string, number> = {};
    let total = 0;

    for (const answer of attempt.answers) {
      const s = answer.score ?? 0;
      total += s;
      const cat = answer.question.category.toLowerCase();
      scoreByCategory[cat] = (scoreByCategory[cat] ?? 0) + s;
    }

    return this.prisma.quizAttempt.update({
      where: { id: attemptId },
      data: {
        status: 'SUBMITTED',
        submittedAt: new Date(),
        totalScore: total,
        jsScore: scoreByCategory['js'] ?? 0,
        webScore: (scoreByCategory['web'] ?? 0) + (scoreByCategory['css'] ?? 0),
        logicScore: (scoreByCategory['logic'] ?? 0) + (scoreByCategory['debugging'] ?? 0),
        motivationScore: (scoreByCategory['motivation'] ?? 0) + (scoreByCategory['backend'] ?? 0),
      },
    });
  }
}
