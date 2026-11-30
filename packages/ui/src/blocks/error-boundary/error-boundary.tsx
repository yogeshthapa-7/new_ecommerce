"use client";

import * as React from "react";
import { DeveloperErrorDisplay, ErrorInfo } from "@lapsi/ui/blocks/error-boundary/developer-error-display";
import Error500 from "@lapsi/ui/blocks/error-pages/500";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  showDeveloperView: boolean;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  isDevelopment?: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDeveloperView:
        props.isDevelopment ?? process.env.NODE_ENV === "development",
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error details
    console.error("Error Boundary caught an error:", error);
    console.error("Error Info:", errorInfo);

    // Update state with error info
    this.setState({
      error,
      errorInfo: {
        componentStack: errorInfo.componentStack || "",
      },
    });

    // Call optional error handler
    this.props.onError?.(error, {
      componentStack: errorInfo.componentStack || "",
    });

    // Send error to logging service in production
    if (process.env.NODE_ENV === "production") {
      this.logErrorToService(error, errorInfo);
    }
  }

  //TODO: Log Error to Service
  private logErrorToService = (error: Error, errorInfo: React.ErrorInfo) => {
    try {
      // Send to your logging service (e.g., Sentry, LogRocket, etc.)
      // This is a placeholder - replace with your actual logging service
      fetch("/api/log-error", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: error.message,
          stack: error.stack,
          componentStack: errorInfo.componentStack,
          userAgent: navigator.userAgent,
          url: window.location.href,
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {
        // Silently fail if logging service is unavailable
      });
    } catch (logError) {
      console.error("Failed to log error to service:", logError);
    }
  };

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  toggleDeveloperView = () => {
    this.setState((prevState) => ({
      showDeveloperView: !prevState.showDeveloperView,
    }));
  };

  render() {
    const { children, fallback: Fallback } = this.props;
    const { hasError, error, errorInfo, showDeveloperView } = this.state;

    if (!hasError) {
      return children;
    }

    // If there's an error and we have a custom fallback component
    if (Fallback && error) {
      return <Fallback error={error} resetError={this.resetError} />;
    }

    // Show developer view if in development or manually toggled
    if (showDeveloperView && error) {
      return (
        <DeveloperErrorDisplay
          error={error}
          errorInfo={errorInfo || undefined}
          resetError={this.resetError}
          showUserFallback={
            process.env.NODE_ENV === "development"
              ? this.toggleDeveloperView
              : undefined
          }
        />
      );
    }

    // Show user-friendly error page
    return <Error500 />;
  }
}

// Hook version for functional components
export function useErrorBoundary() {
  const [error, setError] = React.useState<Error | null>(null);

  const resetError = React.useCallback(() => {
    setError(null);
  }, []);

  const captureError = React.useCallback((error: Error) => {
    setError(error);
  }, []);

  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);

  return { captureError, resetError };
}

// Higher-order component wrapper
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<ErrorBoundaryProps, "children">
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${
    Component.displayName || Component.name || "Component"
  })`;

  return WrappedComponent;
}

export default ErrorBoundary;
