import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../../api/admin';
import { formatDate, scoreColor, scoreLabel, statusColor } from '../../lib/utils';
import { ReviewStatus, Answer, CandidateSummary } from '../../types';

const STATUSES: ReviewStatus[] = ['NEW', 'PASSED', 'MAYBE', 'REJECTED', 'INTERVIEW'];

export default function CandidateDetail() {
  const { id } = useParams<{ id: string }>();
  const qc = useQueryClient();
  const [notes, setNotes] = useState('');
  const [editScore, setEditScore] = useState<Record<string, number>>({});
  const [editComment, setEditComment] = useState<Record<string, string>>({});

  const { data: candidate, isLoading } = useQuery<CandidateSummary>({
    queryKey: ['candidate', id],
    queryFn: () => adminApi.getCandidate(id!),
  });

  useEffect(() => {
    if (candidate) setNotes(candidate.reviewed[0]?.notes ?? '');
  }, [candidate?.id]);

  const statusMutation = useMutation({
    mutationFn: ({ status }: { status: ReviewStatus }) =>
      adminApi.updateStatus(id!, status, notes),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['candidate', id] }),
  });

  const reviewMutation = useMutation({
    mutationFn: ({ answerId }: { answerId: string }) =>
      adminApi.reviewAnswer(answerId, editScore[answerId] ?? 0, editComment[answerId]),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['candidate', id] }),
  });

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading…</div>;
  if (!candidate) return null;

  const attempt = candidate.attempts[0];
  const review = candidate.reviewed[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/admin/candidates" className="text-sm text-gray-500 hover:text-gray-700">
          ← Candidates
        </Link>
        <h1 className="text-base font-semibold text-gray-900">
          {candidate.profile?.fullName ?? candidate.email}
        </h1>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="font-semibold text-gray-800 mb-3">Profile</h2>
            <dl className="space-y-1 text-sm">
              {[
                ['Email', candidate.email],
                ['Phone', candidate.profile?.phone],
                ['Telegram', candidate.profile?.telegram],
                ['LinkedIn', candidate.profile?.linkedIn],
                ['GitHub', candidate.profile?.github],
                ['University', candidate.profile?.university],
              ].map(([k, v]) => v ? (
                <div key={k} className="flex gap-2">
                  <dt className="text-gray-500 w-24 shrink-0">{k}</dt>
                  <dd className="text-gray-900 break-all">{v}</dd>
                </div>
              ) : null)}
            </dl>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="font-semibold text-gray-800 mb-3">Score</h2>
            {attempt ? (
              <div className="space-y-2 text-sm">
                <div className={`text-3xl font-bold ${scoreColor(attempt.totalScore)}`}>
                  {attempt.totalScore ?? '—'} <span className="text-sm font-normal text-gray-500">/ 100</span>
                </div>
                <p className={`text-sm font-medium ${scoreColor(attempt.totalScore)}`}>
                  {scoreLabel(attempt.totalScore)}
                </p>
                <div className="grid grid-cols-2 gap-1 mt-2 text-xs text-gray-600">
                  <span>JS: {attempt.jsScore ?? '—'}</span>
                  <span>Web: {attempt.webScore ?? '—'}</span>
                  <span>Logic: {attempt.logicScore ?? '—'}</span>
                  <span>Motivation: {attempt.motivationScore ?? '—'}</span>
                </div>
                <p className="text-xs text-gray-400">Submitted: {formatDate(attempt.submittedAt)}</p>
              </div>
            ) : (
              <p className="text-gray-400 text-sm">Not attempted</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Decision</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => statusMutation.mutate({ status: s })}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                  review?.status === s
                    ? statusColor(s) + ' border-transparent'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes…"
            rows={2}
            className="w-full border rounded-lg px-3 py-2 text-sm resize-none"
          />
          <button
            onClick={() => statusMutation.mutate({ status: review?.status ?? 'NEW' })}
            disabled={statusMutation.isPending}
            className="mt-2 px-4 py-1.5 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 disabled:opacity-60"
          >
            Save notes
          </button>
        </div>

        {attempt?.answers && (
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Answers</h2>
            <div className="space-y-5">
              {attempt.answers.map((a: Answer) => (
                <div key={a.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-green-600 font-medium uppercase">
                      {a.question.category} · {a.question.points} pts
                    </span>
                    <span className="text-xs text-gray-500">
                      Auto: {a.score ?? '—'} | Manual: {a.manualScore ?? '—'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-800 mb-2 whitespace-pre-wrap">{a.question.text}</p>
                  <div className="bg-gray-50 rounded p-2 text-sm text-gray-700 mb-3 whitespace-pre-wrap font-mono">
                    {typeof a.answerJson === 'string'
                      ? a.answerJson
                      : JSON.stringify(a.answerJson, null, 2)}
                  </div>
                  {(a.question.type === 'SHORT_TEXT' || a.question.type === 'CODING') && (
                    <div className="flex gap-2 items-center flex-wrap">
                      <input
                        type="number"
                        min={0}
                        max={a.question.points}
                        placeholder="Score"
                        defaultValue={a.manualScore ?? ''}
                        onChange={(e) =>
                          setEditScore((p) => ({ ...p, [a.id]: Number(e.target.value) }))
                        }
                        className="w-20 border rounded px-2 py-1 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Comment"
                        defaultValue={a.reviewerComment ?? ''}
                        onChange={(e) =>
                          setEditComment((p) => ({ ...p, [a.id]: e.target.value }))
                        }
                        className="flex-1 border rounded px-2 py-1 text-sm"
                      />
                      <button
                        onClick={() => reviewMutation.mutate({ answerId: a.id })}
                        className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
