"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  GetFirstErrorMessage,
  ParseServer400Error,
} from "@lapsi/shared/hooks/use-api";
import { useLogin } from "@lapsi/shared/hooks/use-auth-api";
import { LoginDto, LoginFields } from "@lapsi/shared/models/auth/login";
import { Form } from "@lapsi/ui/blocks/form/form";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Shield,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ForgetPassword from "./forget-password";

export default function AdminLogin() {
  const [selectedRole, setSelectedRole] = useState("administrator");
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const [errorMessage, setErrorMessage] = useState("");
  const [isForget, setIsForget] = useState(false);

  const roles = [
    { id: "administrator", label: "Administrator", icon: Shield },
    { id: "news-writer", label: "News Writer", icon: ShoppingBag },
    { id: "marketer", label: "Marketer", icon: TrendingUp },
  ];

  const features = [
    "Real-time analytics dashboard",
    "News Post Management",
    "Automated marketing tools",
    "Member Registration",
    "Organization Profile Management",
  ];

  const form = useForm<LoginDto>({
    resolver: zodResolver(LoginFields),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: LoginDto) => {
    // Set redirect path based on selected role
    const redirectPaths = {
      administrator: "/",
      marketer: "/",
    };

    const redirectPath =
      redirectPaths[selectedRole as keyof typeof redirectPaths] || "/";

    if (typeof window !== "undefined") {
      localStorage.setItem("redirectPath", redirectPath);
      localStorage.setItem("selectedRole", selectedRole);
    }

    loginMutation.mutate(data);
  };

  useEffect(() => {
    if (!loginMutation.error) {
      setErrorMessage("");
      return;
    }
    // console.log("error", loginMutation.error);
    // return;

    const response = ParseServer400Error(loginMutation.error!);
    const errorMessage = GetFirstErrorMessage(response!);
    setErrorMessage(errorMessage || "");
    form.setError(
      "username",
      {
        message: "",
      },
      {
        shouldFocus: true,
      }
    );
    form.setError("password", {
      message: "",
    });
  }, [loginMutation.error]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Column - Welcome Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100"></div>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 400"
          fill="none"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="1"
                opacity="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="relative z-10 flex flex-col justify-center px-12 py-16">
          {/* Logo/Brand */}
          <div className="mb-12">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Image src="/logo.png" alt={"Logo"} width={60} height={60} />
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Abhiyan</h1>
            <p className="text-lg text-gray-600">
              Admin Panel for managing your portal.
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-4 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-gray-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Login Form */}
      {isForget ? (
        <ForgetPassword onBack={() => setIsForget(false)} />
      ) : (
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome back
              </h2>
              <p className="text-gray-600">Sign in to access your dashboard</p>
              {loginMutation.isError && (
                <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-400 rounded-r-md">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-4 w-4 text-red-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-2">
                      <p className="text-sm text-red-700 font-medium">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Role Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Login as
              </label>
              <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                {roles.map((role) => {
                  const IconComponent = role.icon;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                        selectedRole === role.id
                          ? "bg-white text-blue-600 shadow-sm"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="hidden sm:inline">{role.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Login Form */}
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Username Input */}
                <div>
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Username
                  </label>
                  <input
                    {...form.register("username")}
                    id="username"
                    type="text"
                    className={`w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-black ${
                      form.formState.errors.username
                        ? "border-red-300 focus:ring-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter your username"
                    disabled={loginMutation.isPending}
                  />
                  {form.formState.errors.username && (
                    <p className="mt-1 text-sm text-red-600">
                      {form.formState.errors.username.message}
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      {...form.register("password")}
                      id="password"
                      type={showPassword ? "text" : "password"}
                      className={`w-full px-3 py-2 pr-10 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-black ${
                        form.formState.errors.password
                          ? "border-red-300 focus:ring-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="Enter your password"
                      disabled={loginMutation.isPending}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loginMutation.isPending}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {form.formState.errors.password && (
                    <p className="mt-1 text-sm text-red-600">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="ml-2 text-sm text-gray-600">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    className="text-sm text-blue-600 hover:text-blue-500 font-medium transition-colors"
                    onClick={() => setIsForget(true)}
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loginMutation.isPending || !form.formState.isValid}
                  className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-md font-medium shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  {loginMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign in</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </Form>
            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                Need help?{" "}
                <button className="text-blue-600 hover:text-blue-500 font-medium transition-colors">
                  Contact support
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
