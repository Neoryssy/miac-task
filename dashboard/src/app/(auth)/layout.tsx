'use client';

import { useRouter } from 'next/navigation';
import { useContext, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { RootStoreContext } from '@/context/RootStoreProvider';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const { authStore } = useContext(RootStoreContext);
  const router = useRouter();

  useEffect(() => {
    authStore.initialize();
    if (authStore.token) router.push('/');
  }, [authStore.initialize, authStore.token]);

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col">
      {children}
    </div>
  );
};

export default observer(AuthLayout);
