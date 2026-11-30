"use client";

import { useEffect } from "react";
import { DeveloperErrorDisplay } from "@lapsi/ui/blocks/error-boundary/developer-error-display";
import Error500 from "@lapsi/ui/blocks/error-pages/500";

export default function Error({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    // Log the error to console in development
    if (process.env.NODE_ENV === "development") {
      console.error("Global error boundary caught an error:", error);
    }

    // Log to external service in production
    if (process.env.NODE_ENV === "production") {
      // Send to your logging service (Sentry, LogRocket, etc.)
      console.error("Production error:", error);
    }
  }, [error]);

  // Show detailed error in development
  if (process.env.NODE_ENV === "development") {
    return (
      <DeveloperErrorDisplay
        error={error}
        resetError={reset}
        showUserFallback={() => {
          // This would switch to the user view, but we'll just show Error500 for now
          window.location.reload();
        }}
      />
    );
  }

  // Show user-friendly error in production
  return <Error500 />;
}
