import { Navigate, Outlet } from 'react-router-dom';
import { AdminSidebar } from '../components/AdminSidebar';
import { useAdminStore } from '../store/adminStore';

export const AdminLayout: React.FC = () => {
  const admin = useAdminStore((s) => s.admin);

  if (!admin?.isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-[#0D0E1A] text-[#e2e8f0]">
      <AdminSidebar />
      <main className="flex-1 overflow-auto p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};
