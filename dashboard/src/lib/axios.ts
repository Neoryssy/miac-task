import { RootStore } from '@/stores/rootStore';
import axios from 'axios';

let rootStoreInstance: RootStore;

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL!,
  withCredentials: true,
});

api.interceptors.request.use(async (config) => {
  if (!rootStoreInstance) throw new Error('Root store not initialized');

  const { authStore } = rootStoreInstance;

  if (authStore.isTokenExpired()) {
    await authStore.refreshToken();
  }

  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`;
  }

  return config;
});

export const setGlobalRootStore = (store: RootStore) => {
  rootStoreInstance = store;
};

export default api;
