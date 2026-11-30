import { create } from "zustand";

interface CustomerAuthModalState {
  // State
  isLoginOpen: boolean;
  isSignupOpen: boolean;
  returnUrl?: string;

  // Actions
  openLogin: (returnUrl?: string) => void;
  openSignup: (returnUrl?: string) => void;
  closeModal: () => void;
  switchToSignup: () => void;
  switchToLogin: () => void;
}

export const useCustomerAuthModalStore = create<CustomerAuthModalState>()(
  (set) => ({
    // Initial state
    isLoginOpen: false,
    isSignupOpen: false,
    returnUrl: undefined,

    // Actions
    openLogin: (returnUrl?: string) => {
      set({
        isLoginOpen: true,
        isSignupOpen: false,
        returnUrl,
      });
    },

    openSignup: (returnUrl?: string) => {
      set({
        isLoginOpen: false,
        isSignupOpen: true,
        returnUrl,
      });
    },

    closeModal: () => {
      set({
        isLoginOpen: false,
        isSignupOpen: false,
        returnUrl: undefined,
      });
    },

    switchToSignup: () => {
      set({
        isLoginOpen: false,
        isSignupOpen: true,
      });
    },

    switchToLogin: () => {
      set({
        isLoginOpen: true,
        isSignupOpen: false,
      });
    },
  })
);
