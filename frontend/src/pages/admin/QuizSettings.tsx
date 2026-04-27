import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/admin';
import { ToggleLeft, ToggleRight } from 'lucide-react';

export default function QuizSettings() {
  const qc = useQueryClient();

  const { data: quizzes = [], isLoading } = useQuery({
    queryKey: ['admin-quizzes'],
    queryFn: adminApi.getQuizzes,
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      adminApi.toggleQuiz(id, isActive),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-quizzes'] }),
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/admin" className="text-sm text-gray-500 hover:text-gray-700">← Dashboard</Link>
        <h1 className="text-base font-semibold text-gray-900">Quiz Settings</h1>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {isLoading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <div className="space-y-3">
            {quizzes.map((q) => (
              <div key={q.id} className="bg-white rounded-xl shadow p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{q.title}</h3>
                  <p className="text-sm text-gray-500">
                    {(q as any)._count?.questions ?? 0} questions · {q.durationMinutes} min
                  </p>
                </div>
                <button
                  onClick={() => toggleMutation.mutate({ id: q.id, isActive: !q.isActive })}
                  className={`flex items-center gap-1.5 text-sm font-medium ${q.isActive ? 'text-green-600' : 'text-gray-400'}`}
                >
                  {q.isActive ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                  {q.isActive ? 'Active' : 'Inactive'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
