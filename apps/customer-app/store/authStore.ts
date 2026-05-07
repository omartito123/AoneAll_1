import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import type { User } from '@/types/models';

type AuthState = {
  user: User | null;
  token: string | null;
  hydrated: boolean;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  hydrated: false,
  login: async (user, token) => {
    await SecureStore.setItemAsync('aoneall_token', token);
    set({ user, token });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync('aoneall_token');
    set({ user: null, token: null });
  },
  hydrate: async () => {
    const token = await SecureStore.getItemAsync('aoneall_token');
    set({ token, hydrated: true });
  },
}));
