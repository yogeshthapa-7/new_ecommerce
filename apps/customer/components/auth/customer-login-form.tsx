"use client";

import { useLogin } from "@lapsi/shared/hooks/use-auth-api";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface CustomerLogin {
  username: string;
  password: string;
  accessToken: string;
}

export default function CustomerLoginForm() {
  const loginMutation = useLogin();
  const { switchToSignup, closeModal } = useCustomerAuthModalStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: loginErrors },
  } = useForm<CustomerLogin>();

  // Close modal when authentication is successful
  useEffect(() => {
    if (isAuthenticated && loginMutation.isSuccess) {
      closeModal();
    }
  }, [isAuthenticated, loginMutation.isSuccess, closeModal]);

  const onLogin = (formData: CustomerLogin) => {
    loginMutation.mutate(formData);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 w-full relative">
      <button
        onClick={closeModal}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
      >
        ×
      </button>

      <h1 className="text-xl font-bold text-gray-900 mb-1">Welcome Back</h1>
      <p className="text-gray-600 text-sm mb-5">Login to your account</p>

      <div className="space-y-3">
        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Mobile Number
          </label>
          <input
            id="mobile"
            type="tel"
            {...registerLogin("username", {
              required: "Mobile number is required!",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Enter valid 10-digit mobile number",
              },
            })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Enter your mobile number"
          />
          {loginErrors.username && (
            <p className="text-red-600 text-sm mt-1">
              {loginErrors.username.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            {...registerLogin("password", {
              required: "Password is required!",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Enter your password"
          />
          {loginErrors.password && (
            <p className="text-red-600 text-sm mt-1">
              {loginErrors.password.message}
            </p>
          )}
        </div>

        <button
          onClick={handleSubmitLogin(onLogin)}
          disabled={loginMutation.isPending}
          className="w-full bg-gradient-to-r from-red-500 to-red-700 text-white py-2.5 px-4 rounded-lg hover:from-red-600 hover:to-red-800 font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loginMutation.isPending ? "Logging in..." : "Login"}
        </button>
      </div>

      <div className="mt-5 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{" "}
          <button
            onClick={switchToSignup}
            className="text-red-600 hover:text-red-700 font-semibold"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}
