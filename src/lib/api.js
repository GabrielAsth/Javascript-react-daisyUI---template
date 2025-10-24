// src/lib/api.ts
import axios from 'axios';
import { Preferences } from '@capacitor/preferences';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // ex.: https://api.seudominio.com
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const { value: token } = await Preferences.get({ key: 'token' });
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      await Preferences.remove({ key: 'token' });
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);
