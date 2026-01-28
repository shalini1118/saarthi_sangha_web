import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useRouter } from "next/navigation";

interface professionals {
  id: number;
  name: string;
  email: string;
  role: string;
  mobile: string;
  firstName: string;
  lastName: string;
  profilePicture: string;
}

interface AuthState {
  professionals: professionals | null;
  token: string | null;
  setAuth: (professionals: professionals, token: string) => void;
  logout: () => void;
}

export const useProfessionalsAuthStore = create(
  persist<AuthState>(
    (set) => ({
      professionals: null,
      token: null,
      setAuth: (professionals, token) => set({ professionals, token }),
      logout: () => {
        set({ professionals: null, token: null });
        // Navigation should be handled in the component, not the store
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Usage in a React component:
export const useLogoutAndNavigate = () => {
  const logout = useProfessionalsAuthStore((state) => state.logout);
  const router = useRouter();
  return () => {
    logout();
    router.push("/");
  };
};
