'use client';

import { RootStore } from '@/stores/rootStore';
import { createContext, useContext, useMemo } from 'react';

export const RootStoreContext = createContext<RootStore>(new RootStore());

export const RootStoreProvider: React.FC<
  Readonly<{
    children: React.ReactNode;
  }>
> = ({ children }) => {
  const rootStore = useMemo(() => new RootStore(), []);

  return (
    <RootStoreContext.Provider value={rootStore}>
      {children}
    </RootStoreContext.Provider>
  );
};

export const useRootStore = () => useContext(RootStoreContext);
