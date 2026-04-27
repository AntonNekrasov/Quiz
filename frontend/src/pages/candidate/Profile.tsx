import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { candidateApi } from '../../api/candidate';
import { useAuth } from '../../context/AuthContext';

const schema = z.object({
  fullName: z.string().min(2, 'Required'),
  phone: z.string().optional(),
  telegram: z.string().optional(),
  linkedIn: z.string().optional(),
  github: z.string().optional(),
  university: z.string().optional(),
  motivation: z.string().min(10, 'Please write a short answer'),
});

type Form = z.infer<typeof schema>;

const fields: { name: keyof Form; label: string; type?: string; textarea?: boolean }[] = [
  { name: 'fullName', label: 'Full name' },
  { name: 'phone', label: 'Phone' },
  { name: 'telegram', label: 'Telegram' },
  { name: 'linkedIn', label: 'LinkedIn URL' },
  { name: 'github', label: 'GitHub URL' },
  { name: 'university', label: 'University / Course' },
  { name: 'motivation', label: 'Why do you want to join?', textarea: true },
];

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: candidateApi.getProfile,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Form>({
    resolver: zodResolver(schema),
    values: profile
      ? {
          fullName: profile.fullName ?? '',
          phone: profile.phone ?? '',
          telegram: profile.telegram ?? '',
          linkedIn: profile.linkedIn ?? '',
          github: profile.github ?? '',
          university: profile.university ?? '',
          motivation: profile.motivation ?? '',
        }
      : undefined,
  });

  const mutation = useMutation({
    mutationFn: candidateApi.updateProfile,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      navigate('/quiz/instructions');
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Your Profile</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{user?.email}</span>
            <button onClick={logout} className="text-sm text-red-500 hover:underline">
              Log out
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-8">
          <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-5">
            {fields.map(({ name, label, textarea }) => (
              <div key={name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                {textarea ? (
                  <textarea
                    {...register(name)}
                    rows={3}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                ) : (
                  <input
                    {...register(name)}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                )}
                {errors[name] && (
                  <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
                )}
              </div>
            ))}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-60 transition"
            >
              {mutation.isPending ? 'Saving…' : 'Save & Continue'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
