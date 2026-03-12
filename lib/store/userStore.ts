import { create } from 'zustand';

interface UserState {
  userId: string | null;
  name: string | null;
  isAuthenticated: boolean;
  login: (name: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  userId: null,
  name: null,
  isAuthenticated: false,
  login: (name: string) => set({ userId: 'user-123', name, isAuthenticated: true }),
  logout: () => set({ userId: null, name: null, isAuthenticated: false }),
}));
