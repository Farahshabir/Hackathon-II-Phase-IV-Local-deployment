// frontend/src/app/register/page.jsx
'use client';

import React from 'react';
import RegisterForm from '@/components/auth/register-form';
import { useUser } from '@/contexts/user-context';

const RegisterPage = () => {
  const { isAuthenticated } = useUser();

  // If user is already authenticated, redirect to dashboard
  if (isAuthenticated) {
    // We can't use router here in the condition, so we'll handle this in the component
    typeof window !== 'undefined' && (window.location.href = '/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/login" className="font-medium text-blue-600 hover:text-blue-500">
            Sign in
          </a>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;