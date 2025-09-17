// store/authStore.ts
import { IUser } from '@/components/type/login/loginType';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
    token: string | null;
    user: IUser | null;
    setAuth: (data: { token: string; user: IUser }) => void;
    setToken: (token: string) => void;
    reset: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            setAuth: ({ token, user }) => set({ token, user }),
            setToken: (token) => set({ token }),
            reset: () => set({ token: null, user: null }),
        }),
        {
            name: 'auth-storage',
        }
    )
);
