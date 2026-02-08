// frontend/src/components/providers.jsx
'use client';

import React from 'react';
import { UserProvider } from '@/contexts/user-context';
import { TaskProvider } from '@/contexts/task-context';
import { AuthProvider } from '@/context/auth-context';

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <UserProvider>
        <TaskProvider>
          {children}
        </TaskProvider>
      </UserProvider>
    </AuthProvider>
  );
}