import { LoginResponseDto } from "@lapsi/shared/models/auth/login";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  username: string;
  email?: string;
  role?: string;
  firstName: string;
}

interface AuthState {
  // State
  token: string | null;
  refreshToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  login: (response: LoginResponseDto) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  updateUser: (user: User) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      token: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,

      // Actions
      login: (response: LoginResponseDto) => {
        const { accessToken, userGroupName, firstName, lastName } = response;
        
        // Create user object from API response
        const user = {
          id: "", // API doesn't provide user ID yet
          username: firstName && lastName ? `${firstName} ${lastName}` : "User",
          firstName: firstName ? firstName : "User",
          email: "", // API doesn't provide email yet
          role: userGroupName || "user",
        };
        
        set({
          token: accessToken,
          refreshToken: null, // API doesn't provide refresh token yet
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });

        // Clear any legacy tokens from localStorage (for compatibility)
        if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
          localStorage.removeItem("authToken");
          localStorage.removeItem("refreshToken");
        }
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      updateUser: (user: User) => {
        set({ user });
      },

      clearAuth: () => {
        get().logout();
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Helper hooks for specific auth states
export const useAuth = () => {
  const { isAuthenticated, user, isLoading } = useAuthStore();
  return { isAuthenticated, user, isLoading };
};

export const useAuthActions = () => {
  const { login, logout, setLoading, updateUser, clearAuth } = useAuthStore();
  return { login, logout, setLoading, updateUser, clearAuth };
};