// Guards for route authentication and authorization
// import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  // const token = sessionStorage.getItem('token');
  // if (!token) {
  //   return <Navigate to="/login" replace/>;
  // }
  return <>{children}</>;
}


