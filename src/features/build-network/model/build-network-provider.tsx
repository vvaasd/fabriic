'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { useStore, type StoreApi } from 'zustand';
import type { Module } from '@/entities/module';
import {
  createBuildNetworkStore,
  type BuildNetworkStore,
} from './build-network-store';

type BuildNetworkStoreApi = StoreApi<BuildNetworkStore>;

const BuildNetworkStoreContext = createContext<BuildNetworkStoreApi | null>(
  null
);

type BuildNetworkProviderProps = {
  moduleData: Module;
  children: ReactNode;
};

export const BuildNetworkProvider = ({
  moduleData,
  children,
}: BuildNetworkProviderProps) => {
  const [store] = useState(() => createBuildNetworkStore(moduleData));

  return (
    <BuildNetworkStoreContext.Provider value={store}>
      {children}
    </BuildNetworkStoreContext.Provider>
  );
};

export const useBuildNetworkStore = <T,>(
  selector: (store: BuildNetworkStore) => T
): T => {
  const storeApi = useContext(BuildNetworkStoreContext);

  if (!storeApi) {
    throw new Error(
      'useBuildNetworkStore must be used within BuildNetworkProvider'
    );
  }

  return useStore(storeApi, selector);
};
