// src/store/authStore.ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UserDetails {
  user_id: number;
  role_id: number;
  registration_no: string;
  user_type: string;
  mobile_no: string;
  email: string;
  firstName?: string;
  lastName?: string;
  userName?:string;
  gender?: string;
  is_active: boolean;
  profilePic?: string;
  company_id?: number;
  isEmployee?: boolean;
  company_emp_id?: string;
  company_name?:string;
  is_company_admin?:boolean;
  company_domain?:string;
  company_type ?:string;
}

interface AuthState {
  user: UserDetails | null;
  token: string | null;
  setAuth: (user: UserDetails, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
