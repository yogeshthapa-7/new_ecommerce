"use client";

import { logAuthEvent } from "@lapsi/shared/logger/auth-logger";
import { useAuth } from "@lapsi/shared/stores/use-auth-store";
import { Loader2 } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
  allowedRoles?: string[];
}

export function AuthGuard({
  children,
  fallback,
  redirectTo = "/auth/login2",
  allowedRoles,
}: Readonly<AuthGuardProps>) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Store the current path to redirect back after login
      if (
        typeof window !== "undefined" &&
        typeof localStorage !== "undefined"
      ) {
        localStorage.setItem("redirectPath", pathname);
      }

      logAuthEvent.unauthorizedAccess(pathname, user?.id);
      router.replace(redirectTo);
      return;
    }

    // Check role-based access
    if (
      isAuthenticated &&
      user &&
      allowedRoles &&
      allowedRoles.length > 0 &&
      !allowedRoles.includes(user.role || "")
    ) {
      logAuthEvent.unauthorizedAccess(pathname, user.id);
      router.replace("/unauthorized");
      return;
    }
  }, [
    isAuthenticated,
    isLoading,
    user,
    router,
    redirectTo,
    pathname,
    allowedRoles,
  ]);

  // Show loading state
  if (isLoading) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-sm text-muted-foreground">
              Checking authentication...
            </p>
          </div>
        </div>
      )
    );
  }

  // Show nothing while redirecting
  if (!isAuthenticated) {
    return null;
  }

  // Check role access
  if (
    allowedRoles &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user?.role || "")
  ) {
    return null;
  }

  return <>{children}</>;
}

export default AuthGuard;
