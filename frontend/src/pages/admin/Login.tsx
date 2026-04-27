import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });
type Form = z.infer<typeof schema>;

export default function AdminLogin() {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  if (user?.role === 'ADMIN') {
    navigate('/admin');
    return null;
  }

  const { register, handleSubmit } = useForm<Form>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (d: Form) => authApi.login(d.email, d.password),
    onSuccess: (data) => {
      if (data.user.role !== 'ADMIN') return;
      login(data.access_token, data.user);
      navigate('/admin');
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Admin Login</h1>
        <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
          <input
            {...register('email')}
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
          <input
            {...register('password')}
            type="password"
            placeholder="Password"
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
          {mutation.isError && <p className="text-red-500 text-sm">Invalid credentials</p>}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-60"
          >
            {mutation.isPending ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
