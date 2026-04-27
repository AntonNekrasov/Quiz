import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/admin';
import { Question, QuestionType, Category } from '../../types';
import { Trash2, Plus } from 'lucide-react';

const TYPES: QuestionType[] = ['SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'SHORT_TEXT', 'CODING'];
const CATEGORIES: Category[] = ['JS', 'WEB', 'LOGIC', 'BACKEND', 'MOTIVATION', 'DEBUGGING', 'CSS'];

const EMPTY = {
  quizId: 'quiz-main',
  type: 'SHORT_TEXT' as QuestionType,
  category: 'JS' as Category,
  difficulty: 'EASY' as const,
  text: '',
  points: 5,
  order: 0,
  optionsJson: undefined as any,
  correctAnswerJson: undefined as any,
};

export default function Questions() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ ...EMPTY });
  const [options, setOptions] = useState('');
  const [correct, setCorrect] = useState('');

  const { data: questions = [], isLoading } = useQuery({
    queryKey: ['admin-questions'],
    queryFn: () => adminApi.getQuestions(),
  });

  const { data: quizzes = [] } = useQuery({
    queryKey: ['admin-quizzes'],
    queryFn: adminApi.getQuizzes,
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<Question> & { quizId: string }) => adminApi.createQuestion(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-questions'] });
      setForm({ ...EMPTY });
      setOptions('');
      setCorrect('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: adminApi.deleteQuestion,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-questions'] }),
  });

  const handleCreate = () => {
    const data: any = { ...form };
    if (options.trim()) {
      data.optionsJson = options.split('\n').map((o) => o.trim()).filter(Boolean);
    }
    if (correct.trim()) {
      data.correctAnswerJson = correct.trim();
    }
    createMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/admin" className="text-sm text-gray-500 hover:text-gray-700">← Dashboard</Link>
        <h1 className="text-base font-semibold text-gray-900">Question Management</h1>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Plus size={16} /> New Question
          </h2>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <select
              value={form.quizId}
              onChange={(e) => setForm((p) => ({ ...p, quizId: e.target.value }))}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              {quizzes.map((q) => (
                <option key={q.id} value={q.id}>{q.title}</option>
              ))}
            </select>
            <select
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value as QuestionType }))}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as Category }))}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input
              type="number"
              value={form.points}
              onChange={(e) => setForm((p) => ({ ...p, points: Number(e.target.value) }))}
              placeholder="Points"
              className="border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <textarea
            value={form.text}
            onChange={(e) => setForm((p) => ({ ...p, text: e.target.value }))}
            placeholder="Question text"
            rows={3}
            className="w-full border rounded-lg px-3 py-2 text-sm mb-3 resize-none"
          />
          {(form.type === 'SINGLE_CHOICE' || form.type === 'MULTIPLE_CHOICE') && (
            <div className="grid grid-cols-2 gap-3 mb-3">
              <textarea
                value={options}
                onChange={(e) => setOptions(e.target.value)}
                placeholder="Options (one per line)"
                rows={4}
                className="border rounded-lg px-3 py-2 text-sm resize-none"
              />
              <input
                value={correct}
                onChange={(e) => setCorrect(e.target.value)}
                placeholder="Correct answer"
                className="border rounded-lg px-3 py-2 text-sm h-fit"
              />
            </div>
          )}
          <button
            onClick={handleCreate}
            disabled={createMutation.isPending || !form.text}
            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 disabled:opacity-60"
          >
            {createMutation.isPending ? 'Adding…' : 'Add Question'}
          </button>
        </div>

        {isLoading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Question</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Pts</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {questions.map((q, i) => (
                  <tr key={q.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-gray-400">{i + 1}</td>
                    <td className="px-4 py-2 text-gray-800 max-w-xs truncate">{q.text}</td>
                    <td className="px-4 py-2 text-gray-500">{q.type}</td>
                    <td className="px-4 py-2 text-gray-500">{q.category}</td>
                    <td className="px-4 py-2 text-gray-700">{q.points}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => deleteMutation.mutate(q.id)}
                        className="text-red-400 hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
