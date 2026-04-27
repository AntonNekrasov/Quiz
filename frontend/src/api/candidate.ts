import client from './client';
import { CandidateProfile } from '../types';

export const candidateApi = {
  getProfile: () => client.get<CandidateProfile>('/candidate/profile').then((r) => r.data),

  updateProfile: (data: Partial<CandidateProfile>) =>
    client.put<CandidateProfile>('/candidate/profile', data).then((r) => r.data),
};
