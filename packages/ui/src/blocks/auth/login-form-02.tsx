"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LogIn, Loader2, GalleryVerticalEnd } from "lucide-react";
import { LoginDto, LoginFields } from "@lapsi/shared/models/auth/login";
import { useLogin } from "@lapsi/shared/hooks/use-auth-api";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { Form, FormElement } from "@lapsi/ui/blocks/form/form";
import { useRouter } from "next/navigation";

interface LoginFormProps extends React.ComponentProps<"div"> {
  redirectPath?: string;
  title?: string;
  description?: string;
}

export function LoginForm({
  redirectPath = "/admin",
  title = "Welcome to Kalankash",
  description = "Sign in to your account to continue",
  ...props
}: Readonly<LoginFormProps>) {
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const router = useRouter();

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
    <div className="flex flex-col gap-6" {...props}>
      <div className="flex flex-col items-center gap-2">
        <a href="#" className="flex flex-col items-center gap-2 font-medium">
          <div className="flex size-8 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-6" />
          </div>
          <span className="sr-only">Kalankash</span>
        </a>
        <h1 className="text-xl font-bold">{title}</h1>
        <p className="text-center text-sm text-muted-foreground">
          {description}
        </p>
      </div>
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

          <div className="text-center">
            <div className="text-muted-foreground text-center text-xs [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary cursor-pointer font-semibold">
              Forgot your password?{" "}
              <a
                href="/reset-password"
                className="text-primary font-semibold hover:text-primary-dark"
              >
                Reset it here.
              </a>
            </div>
          </div>

          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="bg-background text-muted-foreground relative z-10 px-2">
              Or
            </span>
          </div>

          <Button
            variant="outline"
            type="button"
            className="w-full"
            onClick={() => router.push("/vendor-public/sign-up")}
          >
            Create Account
          </Button>
        </form>
      </Form>
    </div>
  );
}
