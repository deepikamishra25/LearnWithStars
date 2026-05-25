import { Navigate, useLocation } from 'react-router-dom';
import { useAdminStore, selectIsAdmin } from '../store/adminStore';

interface AdminAuthGuardProps {
  children: React.ReactNode;
}

/** Only authenticated admins (role=admin) may access admin panel routes. */
export const AdminAuthGuard: React.FC<AdminAuthGuardProps> = ({ children }) => {
  const isAdmin = useAdminStore(selectIsAdmin);
  const location = useLocation();

  if (!isAdmin) {
    return (
      <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
    );
  }

  return <>{children}</>;
};
