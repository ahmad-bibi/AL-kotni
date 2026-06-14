import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';

export function useProtectedRoute(redirectTo: string = '/login') {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // لا توجه إذا كنا بالفعل في صفحة عامة
    const publicPaths = ['/login', '/register'];
    if (publicPaths.includes(location.pathname)) {
      return;
    }

    // لا توجه حتى ينتهي التحميل
    if (isLoading) return;

    // إذا لم يكن مسجلاً، وجه إلى login
    if (!isAuthenticated) {
      navigate(redirectTo, {
        state: { from: location.pathname },
        replace: true,
      });
    }
  }, [isAuthenticated, isLoading, navigate, redirectTo, location.pathname]);

  return { isLoading, isAuthenticated };
}