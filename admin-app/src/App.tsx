import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminCoursesPage } from './pages/AdminCoursesPage';
import { AdminCelebritiesPage } from './pages/AdminCelebritiesPage';
import { AdminLessonsPage } from './pages/AdminLessonsPage';
import { AdminGuestOnlyRoute } from './components/AdminGuestOnlyRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Student routes are not available on the admin app (port 5174). */}
        <Route path="/login" element={<Navigate to="/admin/login" replace />} />
        <Route path="/signup" element={<Navigate to="/admin/login" replace />} />
        <Route path="/courses" element={<Navigate to="/admin/login" replace />} />
        <Route path="/profile" element={<Navigate to="/admin/login" replace />} />
        <Route path="/learn/*" element={<Navigate to="/admin/login" replace />} />

        <Route path="/" element={<Navigate to="/admin/login" replace />} />
        <Route
          path="/admin/login"
          element={
            <AdminGuestOnlyRoute>
              <AdminLoginPage />
            </AdminGuestOnlyRoute>
          }
        />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="courses" element={<AdminCoursesPage />} />
          <Route path="celebrities" element={<AdminCelebritiesPage />} />
          <Route path="lessons" element={<AdminLessonsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
