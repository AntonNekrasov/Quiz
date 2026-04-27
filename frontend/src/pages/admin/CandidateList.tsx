import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/admin';
import { formatDate, scoreLabel, scoreColor, statusColor } from '../../lib/utils';
import { ReviewStatus } from '../../types';

const STATUSES: ReviewStatus[] = ['NEW', 'PASSED', 'MAYBE', 'REJECTED', 'INTERVIEW'];

export default function CandidateList() {
  const [filter, setFilter] = useState<ReviewStatus | ''>('');

  const { data: candidates = [], isLoading } = useQuery({
    queryKey: ['candidates'],
    queryFn: adminApi.getCandidates,
  });

  const filtered = filter
    ? candidates.filter((c) => c.reviewed[0]?.status === filter)
    : candidates;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <Link to="/admin" className="text-lg font-bold text-gray-900 hover:text-green-600">
          ← Quiz Admin
        </Link>
        <h1 className="text-base font-semibold text-gray-700">Candidates</h1>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex gap-2 mb-4 flex-wrap">
          <button
            onClick={() => setFilter('')}
            className={`px-3 py-1 rounded-full text-xs font-medium ${!filter ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            All
          </button>
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1 rounded-full text-xs font-medium ${filter === s ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              {s}
            </button>
          ))}
        </div>

        {isLoading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 text-left">Name / Email</th>
                  <th className="px-4 py-3 text-left">Score</th>
                  <th className="px-4 py-3 text-left">JS</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Submitted</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((c) => {
                  const attempt = c.attempts[0];
                  const review = c.reviewed[0];
                  return (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">
                          {c.profile?.fullName ?? '—'}
                        </div>
                        <div className="text-gray-500 text-xs">{c.email}</div>
                      </td>
                      <td className={`px-4 py-3 font-semibold ${scoreColor(attempt?.totalScore)}`}>
                        {attempt?.totalScore != null ? `${attempt.totalScore}` : '—'}
                        {attempt?.totalScore != null && (
                          <span className="ml-1 text-xs font-normal text-gray-400">
                            ({scoreLabel(attempt.totalScore)})
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{attempt?.jsScore ?? '—'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(review?.status ?? 'NEW')}`}>
                          {review?.status ?? 'NEW'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">
                        {formatDate(attempt?.submittedAt)}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/admin/candidates/${c.id}`}
                          className="text-green-600 hover:underline text-xs"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                      No candidates found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
