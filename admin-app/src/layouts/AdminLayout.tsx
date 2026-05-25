import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '../components/AdminSidebar';
import { AdminAuthGuard } from '../components/AdminAuthGuard';

export const AdminLayout: React.FC = () => (
  <AdminAuthGuard>
    <div className="flex min-h-screen bg-[#0D0E1A] text-[#e2e8f0]">
      <AdminSidebar />
      <main className="flex-1 overflow-auto p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  </AdminAuthGuard>
);
