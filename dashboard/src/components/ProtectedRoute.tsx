'use client';

import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect } from 'react';

const ProtectedRoute = observer(
  ({ children }: { children: React.ReactNode }) => {
    const { authStore } = useContext(RootStoreContext);
    const router = useRouter();

    useEffect(() => {
      if (!authStore.isLoading && !authStore.token) router.push('/login');
    }, [authStore.isLoading, authStore.token, router]);

    if (authStore.isLoading) {
      return (
        <div className="flex h-screen items-center justify-center bg-gray-100">
          <div className="flex items-center">
            <svg
              className="mr-3 -ml-1 size-5 animate-spin text-blue-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span className="text-blue-500">Загрузка...</span>
          </div>
        </div>
      );
    }

    return <>{authStore.token ? children : null}</>;
  }
);

export default ProtectedRoute;
