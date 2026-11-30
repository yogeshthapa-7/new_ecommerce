"use client";

import { signIn } from "next-auth/react";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  GetFirstErrorMessage,
  ParseServer400Error,
} from "@lapsi/shared/hooks/use-api";
import {
  GetLoginNetworkErrorMessage,
  useLogin,
} from "@lapsi/shared/hooks/use-auth-api";
import { LoginDto, LoginFields } from "@lapsi/shared/models/auth/login";
import { Form } from "@lapsi/ui/blocks/form/form";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Package,
  Shield,
  ShoppingBag,
  Star,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function AdminLogin() {
  const [selectedRole, setSelectedRole] = useState("administrator");
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const [errorMessage, setErrorMessage] = useState("");

  const roles = [
    { id: "administrator", label: "Administrator", icon: Shield },
    { id: "vendor", label: "Vendor", icon: ShoppingBag },
    { id: "marketer", label: "Marketer", icon: TrendingUp },
  ];

  const features = [
    "Real-time analytics dashboard",
    "Advanced inventory management",
    "Automated marketing tools",
    "Multi-channel integration",
    "Secure payment processing",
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
    try {
      const result = await signIn("credentials", {
        redirect: true,
        username: data.username,
        password: data.password,
        callbackUrl: "/dashboard",
      });
      console.log("result", result);
    } catch (error) {
      console.error("Sign-in error:", error);
    }

    return;
    // Set redirect path based on selected role
    const redirectPaths = {
      administrator: "/admin/dashboard",
      vendor: "/vendor/dashboard",
      marketer: "/vendor/dashboard",
    };

    const redirectPath =
      redirectPaths[selectedRole as keyof typeof redirectPaths] ||
      "/admin/dashboard";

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

    let errorMessage = GetLoginNetworkErrorMessage(loginMutation.error!);
    if (!errorMessage && loginMutation.error.status === 400) {
      const response = ParseServer400Error(loginMutation.error!);
      errorMessage =
        GetFirstErrorMessage(response!) || "Invalid login credentials.";
    }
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
      {/* Left Column - Enhanced Welcome Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-white relative overflow-hidden">
        {/* Animated Gradient Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundSize: "200% 200%",
          }}
        />

        {/* Animated Overlay Pattern */}
        <motion.div
          className="absolute inset-0 opacity-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 1 }}
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid-pattern"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="30" cy="30" r="1.5" fill="white" opacity="0.5" />
                <circle cx="0" cy="0" r="1.5" fill="white" opacity="0.5" />
                <circle cx="60" cy="0" r="1.5" fill="white" opacity="0.5" />
                <circle cx="0" cy="60" r="1.5" fill="white" opacity="0.5" />
                <circle cx="60" cy="60" r="1.5" fill="white" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShoppingBag className="w-10 h-10 text-white/80" />
        </motion.div>

        <motion.div
          className="absolute top-40 right-20 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <BarChart3 className="w-8 h-8 text-white/80" />
        </motion.div>

        <motion.div
          className="absolute bottom-40 left-20 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <Package className="w-7 h-7 text-white/80" />
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center"
          animate={{
            y: [0, 15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        >
          <Star className="w-6 h-6 text-white/80" />
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 py-16 w-full">
          {/* Logo/Brand */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-2xl"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <ShoppingBag className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
              Kalankash
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              Powerful Admin & Vendor Portal
            </p>
            <p className="text-base text-white/70 mt-1">
              Manage your eCommerce empire with ease
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + index * 0.1,
                }}
              >
                <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">
                  <motion.div
                    className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Check className="w-5 h-5 text-white font-bold" />
                  </motion.div>
                  <span className="text-white font-medium text-base">
                    {feature}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            className="mt-12 grid grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-center">
              <motion.div
                className="text-3xl font-bold text-white mb-1"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                500+
              </motion.div>
              <div className="text-sm text-white/70">Vendors</div>
            </div>
            <div className="text-center border-l border-r border-white/20">
              <motion.div
                className="text-3xl font-bold text-white mb-1"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                10K+
              </motion.div>
              <div className="text-sm text-white/70">Products</div>
            </div>
            <div className="text-center">
              <motion.div
                className="text-3xl font-bold text-white mb-1"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              >
                99.9%
              </motion.div>
              <div className="text-sm text-white/70">Uptime</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Column - Login Form */}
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
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
    </div>
  );
}
