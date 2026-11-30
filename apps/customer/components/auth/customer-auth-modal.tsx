"use client";

import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";
import {
  Dialog,
  DialogContent,
} from "@lapsi/ui/components/dialog";
import CustomerLoginForm from "./customer-login-form";
import CustomerSignupForm from "./customer-signup-form";

export function CustomerAuthModal() {
  const { isLoginOpen, isSignupOpen, closeModal } =
    useCustomerAuthModalStore();

  const isOpen = isLoginOpen || isSignupOpen;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent
        className="max-w-md p-0 overflow-hidden bg-gradient-to-br from-red-50 via-red-100 to-red-50"
        showCloseButton={false}
      >
        {isLoginOpen && <CustomerLoginForm />}
        {isSignupOpen && <CustomerSignupForm />}
      </DialogContent>
    </Dialog>
  );
}
