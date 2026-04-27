import client from './client';
import { User } from '../types';

export interface AuthResponse {
  access_token: string;
  user: User;
}

export const authApi = {
  register: (email: string, password: string) =>
    client.post<AuthResponse>('/auth/register', { email, password }).then((r) => r.data),

  login: (email: string, password: string) =>
    client.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),

  me: () => client.get<User>('/auth/me').then((r) => r.data),
};
