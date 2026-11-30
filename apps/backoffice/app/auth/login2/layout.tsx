"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@lapsi/shared/stores/use-auth-store";

export default function Login2Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Redirect if already logged in
    if (isAuthenticated) {
      const redirectPath =
        localStorage.getItem("redirectPath") || "/admin/dashboard";
      localStorage.removeItem("redirectPath");
      router.replace(redirectPath);
    }
  }, [isAuthenticated, router]);

  // Don't render login form if already authenticated
  if (isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
