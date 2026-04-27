import client from './client';
import {
  CandidateSummary,
  Answer,
  CandidateReview,
  Question,
  Quiz,
  ReviewStatus,
} from '../types';

export const adminApi = {
  getDashboard: () =>
    client.get<{ total: number; submitted: number; byStatus: { status: string; _count: { status: number } }[] }>('/admin/dashboard').then((r) => r.data),

  getCandidates: () => client.get<CandidateSummary[]>('/admin/candidates').then((r) => r.data),

  getCandidate: (id: string) =>
    client.get<CandidateSummary>(`/admin/candidates/${id}`).then((r) => r.data),

  updateStatus: (id: string, status: ReviewStatus, notes?: string) =>
    client
      .patch<CandidateReview>(`/admin/candidates/${id}/status`, { status, notes })
      .then((r) => r.data),

  reviewAnswer: (answerId: string, manualScore: number, reviewerComment?: string) =>
    client
      .patch<Answer>(`/admin/answers/${answerId}/review`, { manualScore, reviewerComment })
      .then((r) => r.data),

  getQuestions: (quizId?: string) => {
    const params = quizId ? `?quizId=${quizId}` : '';
    return client.get<Question[]>(`/admin/questions${params}`).then((r) => r.data);
  },

  createQuestion: (data: Partial<Question> & { quizId: string }) =>
    client.post<Question>('/admin/questions', data).then((r) => r.data),

  updateQuestion: (id: string, data: Partial<Question>) =>
    client.put<Question>(`/admin/questions/${id}`, data).then((r) => r.data),

  deleteQuestion: (id: string) =>
    client.delete(`/admin/questions/${id}`).then((r) => r.data),

  getQuizzes: () => client.get<(Quiz & { _count: { questions: number } })[]>('/admin/quizzes').then((r) => r.data),

  toggleQuiz: (id: string, isActive: boolean) =>
    client.patch<Quiz>(`/admin/quizzes/${id}/toggle`, { isActive }).then((r) => r.data),
};
