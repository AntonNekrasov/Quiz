import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';

import Landing from './pages/public/Landing';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import Profile from './pages/candidate/Profile';
import QuizInstructions from './pages/candidate/QuizInstructions';
import QuizPage from './pages/candidate/Quiz';
import Success from './pages/candidate/Success';
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import CandidateList from './pages/admin/CandidateList';
import CandidateDetail from './pages/admin/CandidateDetail';
import Questions from './pages/admin/Questions';
import QuizSettings from './pages/admin/QuizSettings';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/instructions"
            element={
              <ProtectedRoute>
                <QuizInstructions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:attemptId"
            element={
              <ProtectedRoute>
                <QuizPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/success"
            element={
              <ProtectedRoute>
                <Success />
              </ProtectedRoute>
            }
          />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/candidates"
            element={
              <AdminRoute>
                <CandidateList />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/candidates/:id"
            element={
              <AdminRoute>
                <CandidateDetail />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/questions"
            element={
              <AdminRoute>
                <Questions />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/quiz-settings"
            element={
              <AdminRoute>
                <QuizSettings />
              </AdminRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
