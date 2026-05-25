import { Navigate, useLocation } from 'react-router-dom';
import { useStore, selectIsStudent } from '../store/useStore';

interface StudentAuthGuardProps {
  children: React.ReactNode;
}

/** Only authenticated students (role=student) may access protected learner routes. */
export const StudentAuthGuard: React.FC<StudentAuthGuardProps> = ({
  children,
}) => {
  const isStudent = useStore(selectIsStudent);
  const location = useLocation();

  if (!isStudent) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
};
