// frontend/src/components/auth/auth-guard.jsx
import React from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/user-context';

const AuthGuard = ({ children, requireAuth = true }) => {
  const { isAuthenticated, isLoading } = useUser();
  const router = useRouter();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // If authentication is required but user is not authenticated, redirect to sign-in
  if (requireAuth && !isAuthenticated) {
    // Store the attempted route for redirect after login
    typeof window !== 'undefined' && localStorage.setItem('redirectAfterLogin', window.location.pathname);
    typeof window !== 'undefined' && (window.location.href = '/signin');
    return null;
  }

  // If authentication is NOT required but user IS authenticated, redirect to dashboard
  if (!requireAuth && isAuthenticated) {
    typeof window !== 'undefined' && (window.location.href = '/dashboard');
    return null;
  }

  // Render children if authentication requirements are met
  return <>{children}</>;
};

export default AuthGuard;