import { useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { quizApi } from '../../api/quiz';
import { Timer } from '../../components/Timer';
import { Question, QuizAttempt } from '../../types';

function QuestionView({
  question,
  answer,
  onChange,
}: {
  question: Question;
  answer: unknown;
  onChange: (v: unknown) => void;
}) {
  const opts = question.optionsJson ?? [];

  if (question.type === 'SINGLE_CHOICE') {
    return (
      <div className="space-y-2">
        {opts.map((opt) => (
          <label
            key={opt}
            className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
              answer === opt ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <input
              type="radio"
              name={question.id}
              checked={answer === opt}
              onChange={() => onChange(opt)}
              className="text-green-600"
            />
            <span className="text-sm">{opt}</span>
          </label>
        ))}
      </div>
    );
  }

  if (question.type === 'MULTIPLE_CHOICE') {
    const selected: string[] = Array.isArray(answer) ? (answer as string[]) : [];
    const toggle = (opt: string) => {
      onChange(
        selected.includes(opt) ? selected.filter((o) => o !== opt) : [...selected, opt],
      );
    };
    return (
      <div className="space-y-2">
        {opts.map((opt) => (
          <label
            key={opt}
            className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
              selected.includes(opt) ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => toggle(opt)}
              className="text-green-600"
            />
            <span className="text-sm">{opt}</span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <textarea
      rows={question.type === 'CODING' ? 8 : 4}
      value={typeof answer === 'string' ? answer : ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={question.type === 'CODING' ? 'Write your code here…' : 'Your answer…'}
      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none ${
        question.type === 'CODING' ? 'font-mono' : ''
      }`}
    />
  );
}

export default function QuizPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});

  const { data: attempt, isLoading } = useQuery<QuizAttempt>({
    queryKey: ['attempt', attemptId],
    queryFn: () => quizApi.getAttempt(attemptId!),
  });

  useEffect(() => {
    if (attempt) {
      const saved: Record<string, unknown> = {};
      attempt.answers.forEach((a) => { saved[a.questionId] = a.answerJson; });
      setAnswers(saved);
    }
  }, [attempt?.id]);

  const saveMutation = useMutation({
    mutationFn: ({ qId, val }: { qId: string; val: unknown }) =>
      quizApi.saveAnswer(attemptId!, qId, val),
  });

  const submitMutation = useMutation({
    mutationFn: () => quizApi.submit(attemptId!),
    onSuccess: () => navigate('/quiz/success'),
  });

  const handleChange = useCallback(
    (questionId: string, val: unknown) => {
      setAnswers((prev) => ({ ...prev, [questionId]: val }));
      saveMutation.mutate({ qId: questionId, val });
    },
    [saveMutation],
  );

  const handleExpire = useCallback(() => {
    submitMutation.mutate();
  }, [submitMutation]);

  if (isLoading || !attempt) {
    return <div className="flex items-center justify-center min-h-screen">Loading quiz…</div>;
  }

  if (attempt.status !== 'IN_PROGRESS') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-700">This attempt is already closed.</p>
          <button onClick={() => navigate('/quiz/success')} className="mt-4 text-green-600 hover:underline">
            Go to confirmation
          </button>
        </div>
      </div>
    );
  }

  const questions = attempt.quiz.questions;
  const q = questions[current];
  const answered = Object.keys(answers).filter((k) => {
    const v = answers[k];
    return v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);
  }).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <span className="font-semibold text-gray-800">{attempt.quiz.title}</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{answered}/{questions.length} answered</span>
          <Timer
            startedAt={attempt.startedAt}
            durationMinutes={attempt.quiz.durationMinutes}
            onExpire={handleExpire}
          />
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-1.5 mb-6">
          {questions.map((qq: Question, i: number) => (
            <button
              key={qq.id}
              onClick={() => setCurrent(i)}
              className={`w-8 h-8 rounded text-xs font-medium transition ${
                i === current
                  ? 'bg-green-600 text-white'
                  : answers[qq.id] !== undefined && answers[qq.id] !== '' && answers[qq.id] !== null
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-green-600 font-medium uppercase tracking-wide">
              {q.category} · {q.points} pts
            </span>
            <span className="text-xs text-gray-400">
              {current + 1} / {questions.length}
            </span>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-gray-900 text-base mb-6 leading-relaxed">
            {q.text}
          </pre>
          <QuestionView
            question={q}
            answer={answers[q.id] ?? ''}
            onChange={(v) => handleChange(q.id, v)}
          />
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="px-5 py-2 border rounded-lg text-sm disabled:opacity-40 hover:bg-gray-50 transition"
          >
            Previous
          </button>
          {current < questions.length - 1 ? (
            <button
              onClick={() => setCurrent((c) => c + 1)}
              className="px-5 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition"
            >
              Next
            </button>
          ) : (
            <button
              onClick={() => {
                if (confirm('Submit the quiz? You cannot change answers after submission.')) {
                  submitMutation.mutate();
                }
              }}
              disabled={submitMutation.isPending}
              className="px-5 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 disabled:opacity-60 transition"
            >
              {submitMutation.isPending ? 'Submitting…' : 'Submit Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
