// src/store/authStore.ts
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useRouter } from 'next/navigation';

interface Admin {
  id: number;
  name: string;
  email: string;
}

interface AuthState {
  admin: Admin | null;
  token: string | null;
  setAuth: (admin: Admin, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create(
  persist<AuthState>(
    (set) => ({
      admin: null,
      token: null,
      setAuth: (admin, token) => set({ admin, token }),
      logout: () => {
        set({ admin: null, token: null });
        // Navigation should be handled in the component, not the store
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Usage in a React component:
export const useLogoutAndNavigate = () => {
  const logout = useAuthStore((state) => state.logout);
  const  router  = useRouter()
  return () => {
    logout();
    router.push('/');
  };
};