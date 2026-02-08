// frontend/src/components/auth/protected-route.jsx
import React from 'react';
import { useUser } from '@/contexts/user-context';
import { useRouter } from 'next/navigation';

const ProtectedRoute = ({ children, allowedRoles = ['user', 'admin'] }) => {
  const { user, isAuthenticated, isLoading } = useUser();
  const router = useRouter();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // If not authenticated, redirect to sign-in
  if (!isAuthenticated) {
    typeof window !== 'undefined' && (window.location.href = '/signin');
    return null;
  }

  // Check if user has required role
  const userRole = user?.role || 'user';
  if (!allowedRoles.includes(userRole)) {
    // Redirect to unauthorized page or home
    typeof window !== 'undefined' && (window.location.href = '/');
    return null;
  }

  // Render children if authenticated and authorized
  return <>{children}</>;
};

export default ProtectedRoute;