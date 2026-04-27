export type Role = 'CANDIDATE' | 'ADMIN';
export type QuestionType = 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE' | 'SHORT_TEXT' | 'CODING';
export type Category = 'JS' | 'WEB' | 'LOGIC' | 'BACKEND' | 'MOTIVATION' | 'DEBUGGING' | 'CSS';
export type AttemptStatus = 'IN_PROGRESS' | 'SUBMITTED' | 'EXPIRED';
export type ReviewStatus = 'NEW' | 'PASSED' | 'MAYBE' | 'REJECTED' | 'INTERVIEW';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface CandidateProfile {
  id: string;
  userId: string;
  fullName?: string;
  phone?: string;
  telegram?: string;
  linkedIn?: string;
  github?: string;
  university?: string;
  motivation?: string;
}

export interface Question {
  id: string;
  quizId: string;
  type: QuestionType;
  category: Category;
  difficulty: 'EASY' | 'MEDIUM';
  text: string;
  optionsJson?: string[];
  correctAnswerJson?: unknown;
  points: number;
  order: number;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  durationMinutes: number;
  isActive: boolean;
  questions: Question[];
}

export interface Answer {
  id: string;
  attemptId: string;
  questionId: string;
  answerJson?: unknown;
  isCorrect?: boolean;
  score?: number;
  manualScore?: number;
  reviewerComment?: string;
  question: Question;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  startedAt: string;
  submittedAt?: string;
  status: AttemptStatus;
  totalScore?: number;
  jsScore?: number;
  webScore?: number;
  logicScore?: number;
  motivationScore?: number;
  quiz: Quiz;
  answers: Answer[];
}

export interface CandidateReview {
  id: string;
  userId: string;
  status: ReviewStatus;
  notes?: string;
  updatedAt: string;
}

export interface CandidateSummary {
  id: string;
  email: string;
  createdAt: string;
  profile?: CandidateProfile;
  attempts: QuizAttempt[];
  reviewed: CandidateReview[];
}
