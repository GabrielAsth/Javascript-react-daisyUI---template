import { Preferences } from '@capacitor/preferences';
import { api } from './api';

export async function login(email, password) {
  const { data } = await api.post('/auth/login', { email, password });
  // supondo que backend retorne { token, user }
  await Preferences.set({ key: 'token', value: data.token });
  await Preferences.set({ key: 'user', value: JSON.stringify(data.user) });
  return data;
}

export async function signup(payload) {
  const { data } = await api.post('/auth/register', payload);
  return data;
}

export async function logout() {
  await Preferences.remove({ key: 'token' });
  await Preferences.remove({ key: 'user' });
}
