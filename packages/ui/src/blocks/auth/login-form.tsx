"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LogIn, Loader2 } from "lucide-react";
import { LoginDto, LoginFields } from "@lapsi/shared/models/auth/login";
import { useLogin } from "@lapsi/shared/hooks/use-auth-api";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { FormElement } from "@lapsi/ui/blocks/form/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
// import { Form } from "@lapsi/ui/blocks/";
import { Form } from "@lapsi/ui/blocks/form/form";
interface LoginFormProps {
  redirectPath?: string;
  title?: string;
  description?: string;
}

export function LoginForm({
  redirectPath = "/admin",
  title = "Welcome Back",
  description = "Sign in to your account to continue",
}: Readonly<LoginFormProps>) {
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();

  const form = useForm<LoginDto>({
    resolver: zodResolver(LoginFields),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: LoginDto) => {
    // Store redirect path for after successful login
    if (typeof window !== "undefined" && redirectPath) {
      localStorage.setItem("redirectPath", redirectPath);
    }

    loginMutation.mutate(data);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormElement name="username" label="Username" required>
              <Input
                type="text"
                placeholder="Enter your username"
                autoComplete="username"
                disabled={loginMutation.isPending}
              />
            </FormElement>

            <FormElement name="password" label="Password" required>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={loginMutation.isPending}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  disabled={loginMutation.isPending}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </FormElement>

            <Button
              type="submit"
              className="w-full"
              disabled={loginMutation.isPending || !form.formState.isValid}
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>

            {/* Additional login options can be added here */}
            <div className="text-center text-sm text-gray-600">
              <p>
                Having trouble signing in?{" "}
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-800 underline"
                  onClick={() => {
                    // Add forgot password logic here
                    console.log("Forgot password clicked");
                  }}
                >
                  Contact support
                </button>
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export default LoginForm;
