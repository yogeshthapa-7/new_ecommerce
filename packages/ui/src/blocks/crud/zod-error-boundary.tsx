"use client";

import React from "react";
import { ZodError } from "zod";
import { AnyType } from "@lapsi/shared/types/any-type";

interface ZodErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  zodErrors: string[];
}

interface ZodErrorBoundaryProps {
  children: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  onZodError?: (error: ZodError) => void;
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>;
}

/**
 * Error boundary specifically designed to catch and handle Zod validation errors
 * that might escape other error handling mechanisms
 */
export class ZodErrorBoundary extends React.Component<
  ZodErrorBoundaryProps,
  ZodErrorBoundaryState
> {
  constructor(props: ZodErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      zodErrors: [],
    };
  }

  static getDerivedStateFromError(error: Error): ZodErrorBoundaryState {
    // Check if this is a Zod error
    if (error instanceof ZodError) {
      const zodErrors = error.issues.map((issue) => {
        const field = issue.path.join(".");
        return `${field}: ${issue.message}`;
      });

      return {
        hasError: true,
        error,
        zodErrors,
      };
    }

    return {
      hasError: true,
      error,
      zodErrors: [],
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ZodErrorBoundary caught an error:", error);

    // Call custom error handler
    this.props.onError?.(error, errorInfo);

    // Call Zod-specific error handler
    if (error instanceof ZodError) {
      console.error("Zod validation errors:", error.issues);
      this.props.onZodError?.(error);
    }

    // Add global promise rejection handler when component catches errors
    if (typeof window !== "undefined") {
      const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
        if (event.reason instanceof ZodError) {
          console.error("Uncaught Zod promise rejection:", event.reason.issues);
          this.props.onZodError?.(event.reason);
          
          // Update state to show Zod errors
          this.setState(prevState => ({
            ...prevState,
            zodErrors: [
              ...prevState.zodErrors,
              ...event.reason.issues.map((issue: AnyType) => {
                const field = issue.path.join(".");
                return `${field}: ${issue.message}`;
              })
            ]
          }));
          
          event.preventDefault();
        }
      };

      window.addEventListener("unhandledrejection", handleUnhandledRejection);
      
      // Clean up after 10 seconds to avoid memory leaks
      setTimeout(() => {
        window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      }, 10000);
    }
  }

  reset = () => {
    this.setState({
      hasError: false,
      error: null,
      zodErrors: [],
    });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback component
      if (this.props.fallback) {
        return <this.props.fallback error={this.state.error!} reset={this.reset} />;
      }

      // Default fallback for Zod errors
      if (this.state.error instanceof ZodError || this.state.zodErrors.length > 0) {
        return (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 m-4">
            <h3 className="text-sm font-medium text-red-800 mb-2">
              Validation Errors
            </h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              {this.state.zodErrors.map((error, index) => (
                <li key={index} className="text-sm text-red-700">
                  {error}
                </li>
              ))}
            </ul>
            <button
              onClick={this.reset}
              className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded hover:bg-red-200"
            >
              Try Again
            </button>
          </div>
        );
      }

      // Default fallback for other errors
      return (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 m-4">
          <h3 className="text-sm font-medium text-red-800 mb-2">
            Something went wrong
          </h3>
          <p className="text-sm text-red-700 mb-4">
            {this.state.error?.message || "An unexpected error occurred"}
          </p>
          <button
            onClick={this.reset}
            className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded hover:bg-red-200"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Hook to handle promise rejections in functional components
 */
export function useZodErrorHandler(onZodError?: (error: ZodError) => void) {
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (event.reason instanceof ZodError) {
        console.error("Uncaught Zod promise rejection in hook:", event.reason.issues);
        onZodError?.(event.reason);
        event.preventDefault(); // Prevent default browser error handling
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, [onZodError]);
}