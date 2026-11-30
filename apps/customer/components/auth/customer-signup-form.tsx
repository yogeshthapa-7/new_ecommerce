"use client";

import { ApiService } from "@lapsi/shared/api/client";
import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface CustomerSignUp {
  mobileNo: string;
}

export default function CustomerSignupForm() {
  const api = new ApiService();
  const { switchToLogin, closeModal } = useCustomerAuthModalStore();

  const {
    register: registerSignup,
    handleSubmit: handleSubmitSignupForm,
    formState: { errors: signupErrors, isSubmitting },
    reset: resetSignup,
  } = useForm<CustomerSignUp>();

  const onSignup = async (values: CustomerSignUp) => {
    try {
      const response = await api.get<any>(
        `Customer/CustomerSignup?mobileNo=${values.mobileNo}`
      );
      if (response.isSuccess) {
        toast.success(response.message);
        resetSignup();
        // Switch to login after successful signup
        switchToLogin();
      } else {
        toast.error(response.message);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl p-8 w-full border border-gray-200 relative">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
        <button
          onClick={() => {
            closeModal();
            resetSignup();
          }}
          className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
        >
          ×
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-6">
        Enter your mobile number to get started
      </p>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="signup-mobile"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Mobile Number
          </label>
          <input
            id="signup-mobile"
            type="tel"
            {...registerSignup("mobileNo", {
              required: "Mobile number is required!",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Enter valid 10-digit mobile number",
              },
            })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Enter your mobile number"
          />
          {signupErrors.mobileNo && (
            <p className="text-red-600 text-sm mt-1">
              {signupErrors.mobileNo.message}
            </p>
          )}
        </div>

        <button
          onClick={handleSubmitSignupForm(onSignup)}
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-red-500 to-red-700 text-white py-3 px-4 rounded-lg hover:from-red-600 hover:to-red-800 font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Confirming..." : "Confirm"}
        </button>
      </div>

      <div className="mt-5 text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={switchToLogin}
            className="text-red-600 hover:text-red-700 font-semibold"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
