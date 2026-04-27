import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../api/admin';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { Users, CheckSquare, LogOut } from 'lucide-react';

export default function Dashboard() {
  const { logout } = useAuth();

  const { data } = useQuery({
    queryKey: ['dashboard'],
    queryFn: adminApi.getDashboard,
  });

  const statusCounts = Object.fromEntries(
    (data?.byStatus ?? []).map((s) => [s.status, s._count.status]),
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-bold text-gray-900">Quiz Admin</h1>
        <div className="flex items-center gap-4">
          <Link to="/admin/candidates" className="text-sm text-green-600 hover:underline">
            Candidates
          </Link>
          <Link to="/admin/questions" className="text-sm text-green-600 hover:underline">
            Questions
          </Link>
          <Link to="/admin/quiz-settings" className="text-sm text-green-600 hover:underline">
            Quiz Settings
          </Link>
          <button onClick={logout} className="text-sm text-red-500 hover:underline flex items-center gap-1">
            <LogOut size={14} /> Log out
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Dashboard</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard icon={<Users size={20} />} label="Total Candidates" value={data?.total ?? 0} />
          <StatCard icon={<CheckSquare size={20} />} label="Submitted" value={data?.submitted ?? 0} />
          <StatCard icon={<Users size={20} />} label="Pending Review" value={statusCounts['NEW'] ?? 0} />
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-gray-800 mb-4">By Status</h3>
          <div className="space-y-2">
            {['NEW', 'PASSED', 'MAYBE', 'REJECTED', 'INTERVIEW'].map((s) => (
              <div key={s} className="flex justify-between text-sm">
                <span className="text-gray-600">{s}</span>
                <span className="font-medium">{statusCounts[s] ?? 0}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
      <div className="text-green-500">{icon}</div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}
