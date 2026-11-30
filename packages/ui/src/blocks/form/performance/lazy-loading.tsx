"use client";

import * as React from "react";
import { Skeleton } from "@lapsi/ui/components/skeleton";
import { performanceMonitor } from "@lapsi/ui/blocks/form/performance/bundle-optimization";
import { AnyType } from "@lapsi/shared/types/any-type";

/**
 * Enhanced lazy loading wrapper with performance tracking
 * and intelligent loading strategies
 */
interface LazyFormElementProps {
  componentName: string;
  fallback?: React.ReactNode;
  preload?: boolean;
  priority?: 'high' | 'low' | 'idle';
  onLoadStart?: () => void;
  onLoadEnd?: (loadTime: number) => void;
  children: React.ReactNode;
}

/**
 * Custom hook for intelligent component loading
 */
export const useLazyFormElement = (
  componentName: string,
  importFn: () => Promise<AnyType>,
  options: {
    preload?: boolean;
    priority?: 'high' | 'low' | 'idle';
    fallback?: React.ReactNode;
  } = {}
) => {
  const [Component, setComponent] = React.useState<React.ComponentType<AnyType> | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);
  const loadStartTime = React.useRef<number>(0);

  const loadComponent = React.useCallback(async () => {
    if (Component || isLoading) return;

    setIsLoading(true);
    loadStartTime.current = performance.now();
    
    try {
      const loadedModule = await importFn();
      const LoadedComponent = loadedModule.default || loadedModule;
      
      const loadTime = performance.now() - loadStartTime.current;
      performanceMonitor.trackLoadTime(componentName, loadTime);
      performanceMonitor.trackUsage(componentName);
      
      setComponent(() => LoadedComponent);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load component'));
      console.error(`Failed to load ${componentName}:`, err);
    } finally {
      setIsLoading(false);
    }
  }, [Component, componentName, importFn, isLoading]);

  // Preload component if requested
  React.useEffect(() => {
    if (options.preload) {
      if (options.priority === 'idle' && 'requestIdleCallback' in window) {
        requestIdleCallback(() => loadComponent());
      } else {
        loadComponent();
      }
    }
  }, [loadComponent, options.preload, options.priority]);

  return {
    Component,
    isLoading,
    error,
    loadComponent,
  };
};

/**
 * Lazy form element wrapper with performance monitoring
 */
export const LazyFormElement: React.FC<LazyFormElementProps> = ({
  componentName,
  fallback,
  preload = false,
  // priority = 'high',
  // onLoadStart,
  // onLoadEnd,
  children,
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const elementRef = React.useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  React.useEffect(() => {
    if (preload) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const defaultFallback = React.useMemo(() => {
    switch (componentName) {
      case 'ServerSearch':
        return (
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        );
      case 'Date':
        return (
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
        );
      case 'File':
        return (
          <div className="space-y-2">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-16 w-full" />
          </div>
        );
      default:
        return <Skeleton className="h-20 w-full" />;
    }
  }, [componentName]);

  return (
    <div ref={elementRef}>
      {isVisible ? children : (fallback || defaultFallback)}
    </div>
  );
};

/**
 * Performance-optimized form element factory
 */
export const createLazyFormElement = <T extends Record<string, AnyType>>(
  componentName: string,
  importFn: () => Promise<{ default: React.ComponentType<T> }>,
  options?: {
    preload?: boolean;
    priority?: 'high' | 'low' | 'idle';
    fallback?: React.ReactNode;
  }
) => {
  return React.memo(React.forwardRef<HTMLDivElement, T>((props, ref) => {
    const { Component, isLoading, error, loadComponent } = useLazyFormElement(
      componentName,
      importFn,
      options
    );

    // Load component on first render if not preloaded
    React.useEffect(() => {
      if (!Component && !isLoading && !options?.preload) {
        loadComponent();
      }
    }, [Component, isLoading, loadComponent]);

    if (error) {
      return (
        <div className="p-4 border border-red-200 rounded-md bg-red-50">
          <p className="text-sm text-red-600">
            Failed to load {componentName} component
          </p>
          <button
            onClick={loadComponent}
            className="text-xs text-red-500 underline mt-1"
          >
            Retry
          </button>
        </div>
      );
    }

    if (!Component || isLoading) {
      return (
        <LazyFormElement
          componentName={componentName}
          fallback={options?.fallback}
        >
          <div />
        </LazyFormElement>
      );
    }

    return <Component ref={ref} {...props} />;
  }));
};

/**
 * HOC for adding performance tracking to any form component
 */
export const withPerformanceTracking = <T extends Record<string, AnyType>>(
  WrappedComponent: React.ComponentType<T>,
  componentName: string
) => {
  return React.memo(React.forwardRef<AnyType, T>((props, ref) => {
    // const renderStartTime = React.useRef<number>(0);

    React.useEffect(() => {
      // renderStartTime.current = performance.now();
      performanceMonitor.trackUsage(componentName);

      // return () => {
      //   const renderTime = performance.now() - renderStartTime.current;
      //   // Track render time if needed for performance analysis
      // };
    }, []);

    return <WrappedComponent ref={ref} {...(props as AnyType)} />;
  }));
};