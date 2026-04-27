import client from './client';
import { Quiz, QuizAttempt, Answer } from '../types';

export const quizApi = {
  getActive: () => client.get<Quiz>('/quiz/active').then((r) => r.data),

  start: (quizId: string) =>
    client.post<QuizAttempt>(`/quiz/${quizId}/start`).then((r) => r.data),

  getAttempt: (attemptId: string) =>
    client.get<QuizAttempt>(`/quiz/attempt/${attemptId}`).then((r) => r.data),

  saveAnswer: (attemptId: string, questionId: string, answerJson: unknown) =>
    client
      .post<Answer>(`/quiz/attempt/${attemptId}/answer`, { questionId, answerJson })
      .then((r) => r.data),

  submit: (attemptId: string) =>
    client.post<QuizAttempt>(`/quiz/attempt/${attemptId}/submit`).then((r) => r.data),
};
