import { CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Success() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center bg-white rounded-xl shadow p-10">
        <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz Submitted!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for completing the quiz. Our team will review your answers and get back to you soon.
        </p>
        <button
          onClick={logout}
          className="px-6 py-2.5 border rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
