'use client';

import Header from '@/components/Header';
import ProtectedRoute from '@/components/ProtectedRoute';

const Layout = ({ children }: { children: React.ReactNode }) => {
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
