import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(...inputs);
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function scoreLabel(score: number | null | undefined): string {
  if (score == null) return '—';
  if (score >= 70) return 'Strong';
  if (score >= 55) return 'Potential';
  if (score >= 45) return 'Weak';
  return 'Reject';
}

export function scoreColor(score: number | null | undefined): string {
  if (score == null) return 'text-gray-400';
  if (score >= 70) return 'text-green-600';
  if (score >= 55) return 'text-yellow-600';
  if (score >= 45) return 'text-orange-600';
  return 'text-red-600';
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    NEW: 'bg-gray-100 text-gray-700',
    PASSED: 'bg-green-100 text-green-700',
    MAYBE: 'bg-yellow-100 text-yellow-700',
    REJECTED: 'bg-red-100 text-red-700',
    INTERVIEW: 'bg-blue-100 text-blue-700',
  };
  return map[status] ?? 'bg-gray-100 text-gray-700';
}
