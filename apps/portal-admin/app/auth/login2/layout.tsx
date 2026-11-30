"use client";

import { useAuth } from "@lapsi/shared/stores/use-auth-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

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
      const redirectPath = localStorage.getItem("redirectPath") || "/";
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
