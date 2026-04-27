import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { quizApi } from '../../api/quiz';
import { Clock, AlertTriangle, CheckCircle } from 'lucide-react';

export default function QuizInstructions() {
  const navigate = useNavigate();

  const { data: quiz, isLoading, error } = useQuery({
    queryKey: ['active-quiz'],
    queryFn: quizApi.getActive,
  });

  const startMutation = useMutation({
    mutationFn: () => quizApi.start(quiz!.id),
    onSuccess: (attempt) => {
      navigate(`/quiz/${attempt.id}`);
    },
  });

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading…</div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-red-500">No active quiz found</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-xl w-full bg-white rounded-xl shadow p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{quiz!.title}</h1>
        {quiz!.description && <p className="text-gray-600 mb-6">{quiz!.description}</p>}

        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-2 text-gray-700">
            <Clock size={18} className="text-green-500" />
            <span>{quiz!.durationMinutes} minutes</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle size={18} className="text-green-500" />
            <span>{quiz!.questions.length} questions</span>
          </div>
          <div className="flex items-start gap-2 text-amber-700 bg-amber-50 rounded-lg p-3">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <span className="text-sm">
              You can only attempt this quiz once. Make sure you are ready before starting.
            </span>
          </div>
        </div>

        <button
          onClick={() => startMutation.mutate()}
          disabled={startMutation.isPending}
          className="w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-60 transition"
        >
          {startMutation.isPending ? 'Starting…' : 'Start Quiz'}
        </button>
      </div>
    </div>
  );
}
