import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { DashboardPage } from './pages/DashboardPage';
import { SelectTeacherPage } from './pages/SelectTeacherPage';
import { CoursesPage } from './pages/CoursesPage';
import { LearnPage } from './pages/LearnPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { StudentAuthGuard } from './components/StudentAuthGuard';
import { GuestOnlyRoute } from './components/GuestOnlyRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin routes are not available on the student app (port 5173). */}
        <Route path="/admin/*" element={<Navigate to="/" replace />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="select-teacher" element={<SelectTeacherPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route
            path="learn/:id"
            element={
              <StudentAuthGuard>
                <LearnPage />
              </StudentAuthGuard>
            }
          />
          <Route
            path="profile"
            element={
              <StudentAuthGuard>
                <ProfilePage />
              </StudentAuthGuard>
            }
          />
          <Route
            path="login"
            element={
              <GuestOnlyRoute>
                <LoginPage />
              </GuestOnlyRoute>
            }
          />
          <Route
            path="signup"
            element={
              <GuestOnlyRoute>
                <SignupPage />
              </GuestOnlyRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
