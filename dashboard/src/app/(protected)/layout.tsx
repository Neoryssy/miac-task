'use client';

import Header from '@/components/Header';
import ProtectedRoute from '@/components/ProtectedRoute';
import { RootStoreContext, useRootStore } from '@/context/RootStoreProvider';
import { setGlobalRootStore } from '@/lib/axios';
import { useContext, useEffect } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { authStore } = useContext(RootStoreContext);
  const rootStore = useRootStore();
  setGlobalRootStore(rootStore);

  useEffect(() => {
    (async () => {
      await authStore.initialize();
    })();
  }, [authStore]);

  return (
    <ProtectedRoute>
      <div className="flex h-screen flex-col bg-gray-100">
        <Header />
        <main className="flex min-h-0 flex-1 flex-col gap-6 p-6">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default Layout;
