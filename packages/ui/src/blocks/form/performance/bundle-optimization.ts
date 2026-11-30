/**
 * Bundle Optimization Utilities for FormElement Extensions
 * 
 * This file provides utilities to analyze and optimize bundle size
 * for FormElement extensions. It includes techniques to minimize
 * the impact on the main bundle while maintaining excellent UX.
 */

// Bundle analysis configuration
export interface BundleConfig {
  enableCodeSplitting: boolean;
  lazyLoadThreshold: number; // bytes
  preloadCriticalComponents: boolean;
  enableTreeShaking: boolean;
  compressionLevel: 'gzip' | 'brotli' | 'both';
}

// Performance metrics tracking
export interface PerformanceMetrics {
  componentLoadTime: number;
  bundleSize: number;
  renderTime: number;
  memoryUsage: number;
}

// Component usage analytics
export interface ComponentUsage {
  componentName: string;
  usageCount: number;
  avgLoadTime: number;
  bundleImpact: number;
}

/**
 * Default configuration for optimal performance
 */
export const DEFAULT_BUNDLE_CONFIG: BundleConfig = {
  enableCodeSplitting: true,
  lazyLoadThreshold: 50000, // 50KB
  preloadCriticalComponents: true,
  enableTreeShaking: true,
  compressionLevel: 'both',
};

/**
 * Critical components that should be loaded immediately
 * These are commonly used form fields that benefit from immediate availability
 */
export const CRITICAL_COMPONENTS = [
  'Text',
  'Number', 
  'Textarea',
  'Select',
  'Checkbox',
] as const;

/**
 * Advanced components that can be lazy-loaded
 * These components are less frequently used and can afford loading delay
 */
export const LAZY_COMPONENTS = [
  'Password',
  'ServerSearch',
  'Date',
  'File',
  'Switch',
  'Radio',
] as const;

/**
 * Bundle size estimations for each component (in bytes, gzipped)
 * These values should be updated based on actual webpack bundle analysis
 */
export const COMPONENT_SIZES: Record<string, number> = {
  Text: 2500,
  Number: 3000,
  Textarea: 2800,
  Select: 8500,
  Checkbox: 2200,
  Password: 4200,
  ServerSearch: 15000,
  Date: 25000,
  File: 18000,
  Switch: 3800,
  Radio: 4500,
};

/**
 * Performance monitoring utilities
 */
export class FormElementPerformanceMonitor {
  private metrics: Map<string, PerformanceMetrics> = new Map();
  private usage: Map<string, ComponentUsage> = new Map();

  /**
   * Track component load time
   */
  trackLoadTime(componentName: string, loadTime: number): void {
    const existing = this.metrics.get(componentName);
    const metrics: PerformanceMetrics = {
      componentLoadTime: loadTime,
      bundleSize: COMPONENT_SIZES[componentName] || 0,
      renderTime: existing?.renderTime || 0,
      memoryUsage: existing?.memoryUsage || 0,
    };
    this.metrics.set(componentName, metrics);
  }

  /**
   * Track component usage
   */
  trackUsage(componentName: string): void {
    const existing = this.usage.get(componentName) || {
      componentName,
      usageCount: 0,
      avgLoadTime: 0,
      bundleImpact: COMPONENT_SIZES[componentName] || 0,
    };

    existing.usageCount += 1;
    this.usage.set(componentName, existing);
  }

  /**
   * Get performance report
   */
  getPerformanceReport(): {
    totalBundleSize: number;
    mostUsedComponents: ComponentUsage[];
    slowestComponents: string[];
    recommendations: string[];
  } {
    const totalBundleSize = Array.from(this.usage.values())
      .reduce((sum, usage) => sum + usage.bundleImpact, 0);

    const mostUsedComponents = Array.from(this.usage.values())
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, 5);

    const slowestComponents = Array.from(this.metrics.entries())
      .sort(([, a], [, b]) => b.componentLoadTime - a.componentLoadTime)
      .slice(0, 3)
      .map(([name]) => name);

    const recommendations = this.generateRecommendations();

    return {
      totalBundleSize,
      mostUsedComponents,
      slowestComponents,
      recommendations,
    };
  }

  /**
   * Generate optimization recommendations
   */
  private generateRecommendations(): string[] {
    const recommendations: string[] = [];
    const usage = Array.from(this.usage.values());

    // Check for underused heavy components
    const heavyUnderusedComponents = usage.filter(
      component => 
        component.bundleImpact > 10000 && 
        component.usageCount < 5
    );

    if (heavyUnderusedComponents.length > 0) {
      recommendations.push(
        `Consider lazy-loading these heavy, underused components: ${
          heavyUnderusedComponents.map(c => c.componentName).join(', ')
        }`
      );
    }

    // Check for frequently used components that should be preloaded
    const frequentlyUsedLazy = usage.filter(
      component =>
        component.usageCount > 20 &&
        LAZY_COMPONENTS.includes(component.componentName as typeof LAZY_COMPONENTS[number])
    );

    if (frequentlyUsedLazy.length > 0) {
      recommendations.push(
        `Consider preloading these frequently used components: ${
          frequentlyUsedLazy.map(c => c.componentName).join(', ')
        }`
      );
    }

    return recommendations;
  }
}

/**
 * Webpack bundle analyzer helper
 */
export const generateBundleAnalysis = () => {
  const analysis = {
    totalEstimatedSize: Object.values(COMPONENT_SIZES).reduce((a, b) => a + b, 0),
    criticalComponentsSize: CRITICAL_COMPONENTS.reduce(
      (sum, component) => sum + (COMPONENT_SIZES[component] || 0), 
      0
    ),
    lazyComponentsSize: LAZY_COMPONENTS.reduce(
      (sum, component) => sum + (COMPONENT_SIZES[component] || 0), 
      0
    ),
    recommendations: [
      'Enable code splitting for components > 10KB',
      'Use dynamic imports for advanced components',
      'Implement resource hints for critical components',
      'Monitor actual usage patterns in production',
    ],
  };

  return analysis;
};

/**
 * Resource hints for preloading critical components
 */
export const getResourceHints = (): string[] => {
  return [
    '<!-- Preload critical form components -->',
    '<link rel="modulepreload" href="/chunks/form-text.js">',
    '<link rel="modulepreload" href="/chunks/form-number.js">',
    '<link rel="modulepreload" href="/chunks/form-select.js">',
    '<!-- Prefetch advanced components for likely usage -->',
    '<link rel="prefetch" href="/chunks/form-date.js">',
    '<link rel="prefetch" href="/chunks/form-server-search.js">',
  ];
};

// Singleton instance for global performance monitoring
export const performanceMonitor = new FormElementPerformanceMonitor();