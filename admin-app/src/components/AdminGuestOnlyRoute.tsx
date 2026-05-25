import { Navigate } from 'react-router-dom';
import { useAdminStore, selectIsAdmin } from '../store/adminStore';

interface AdminGuestOnlyRouteProps {
  children: React.ReactNode;
}

export const AdminGuestOnlyRoute: React.FC<AdminGuestOnlyRouteProps> = ({
  children,
}) => {
  const isAdmin = useAdminStore(selectIsAdmin);

  if (isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
};
