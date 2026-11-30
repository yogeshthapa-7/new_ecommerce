"use client";
import { useAuth } from "@lapsi/shared/stores/use-auth-store";
import { LoaderFive } from "@lapsi/ui/components/loader";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Redirect if already logged in
    if (isAuthenticated) {
      const redirectPath =
        localStorage.getItem("redirectPath") || "/news-category";
      localStorage.removeItem("redirectPath");
      router.replace(redirectPath);
    } else {
      // Redirect to login if not logged in
      router.replace("/auth/login2");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="absolute inset-0 m-auto h-16 w-32">
      <LoaderFive text={"Preparing portal"} />
    </div>
  );
}
