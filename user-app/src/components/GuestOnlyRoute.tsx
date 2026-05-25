import { Navigate } from 'react-router-dom';
import { useStore, selectIsStudent } from '../store/useStore';

interface GuestOnlyRouteProps {
  children: React.ReactNode;
}

/** Login/signup — redirect authenticated students away. */
export const GuestOnlyRoute: React.FC<GuestOnlyRouteProps> = ({ children }) => {
  const isStudent = useStore(selectIsStudent);

  if (isStudent) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
