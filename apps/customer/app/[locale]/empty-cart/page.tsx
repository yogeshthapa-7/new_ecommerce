"use client";
import { MainLayout } from "@/components/layout/main-layout";
import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";

export default function EmptyCart() {
  const { openLogin, openSignup } = useCustomerAuthModalStore();

  return (
    <MainLayout>
      <div className="w-full flex flex-col items-center justify-center py-2 px-4">
        <video
          src="/emptycart.mp4"
          autoPlay
          loop
          muted
          className="w-72 h-auto mb-2"
        />

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Your cart is empty
        </h2>

        <p className="text-gray-600 text-center max-w-md mb-6">
          You're not logged in. Please sign in to view or add items to your
          cart.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => openLogin()}
            className="px-5 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

          <button
            onClick={() => openSignup()}
            className="px-5 py-1 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
          >
            Sign Up
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
