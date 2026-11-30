/**
 * Vendor Analytics API Hooks
 *
 * Custom hooks for vendor dashboard analytics and statistics.
 * Provides comprehensive data for vendor performance tracking.
 */

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@lapsi/shared/api/client";
import type {
  VendorDashboardStatsDto,
  SalesTrendDto,
  ProductPerformanceDto,
  CategoryPerformanceDto,
  CustomerInsightsDto,
  InventoryMetricsDto,
  RevenueBreakdownDto,
  PerformanceMetricsDto,
  RecentActivityDto,
  DashboardAlertsDto,
  ComparisonDataDto,
  AnalyticsFilterDto,
  TrendPeriod,
} from "../models/vendor-analytics";

export function useVendorAnalyticsApi() {
  /**
   * Get comprehensive dashboard statistics
   * Includes all KPIs for the main dashboard overview
   */
  const useGetDashboardStats = () => {
    return useQuery<VendorDashboardStatsDto>({
      queryKey: ["vendor", "analytics", "dashboard-stats"],
      queryFn: async () => {
        const response = await apiClient.get<VendorDashboardStatsDto>("/vendor/analytics/dashboard-stats");
        return response.data;
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: true,
    });
  };

  /**
   * Get sales trend data over a specified period
   * Returns time-series data for charts
   */
  const useGetSalesTrend = (period: TrendPeriod = "30days") => {
    return useQuery<SalesTrendDto>({
      queryKey: ["vendor", "analytics", "sales-trend", period],
      queryFn: async () => {
        const response = await apiClient.get<SalesTrendDto>("/vendor/analytics/sales-trend", {
          params: { period },
        });
        return response.data;
      },
      staleTime: 10 * 60 * 1000, // 10 minutes
    });
  };

  /**
   * Get top performing products with detailed metrics
   * Includes sales, revenue, ratings, and trends
   */
  const useGetProductPerformance = (limit: number = 10) => {
    return useQuery<ProductPerformanceDto>({
      queryKey: ["vendor", "analytics", "product-performance", limit],
      queryFn: async () => {
        const response = await apiClient.get<ProductPerformanceDto>("/vendor/analytics/product-performance", {
          params: { limit },
        });
        return response.data;
      },
      staleTime: 15 * 60 * 1000, // 15 minutes
    });
  };

  /**
   * Get category-wise performance breakdown
   * Shows revenue distribution across categories
   */
  const useGetCategoryPerformance = () => {
    return useQuery<CategoryPerformanceDto>({
      queryKey: ["vendor", "analytics", "category-performance"],
      queryFn: async () => {
        const response = await apiClient.get<CategoryPerformanceDto>("/vendor/analytics/category-performance");
        return response.data;
      },
      staleTime: 15 * 60 * 1000,
    });
  };

  /**
   * Get customer insights and demographics
   * Includes top customers, location data, and behavior patterns
   */
  const useGetCustomerInsights = () => {
    return useQuery<CustomerInsightsDto>({
      queryKey: ["vendor", "analytics", "customer-insights"],
      queryFn: async () => {
        const response = await apiClient.get<CustomerInsightsDto>("/vendor/analytics/customer-insights");
        return response.data;
      },
      staleTime: 30 * 60 * 1000, // 30 minutes
    });
  };

  /**
   * Get inventory health metrics
   * Includes stock levels, turnover rates, and alerts
   */
  const useGetInventoryMetrics = () => {
    return useQuery<InventoryMetricsDto>({
      queryKey: ["vendor", "analytics", "inventory-metrics"],
      queryFn: async () => {
        const response = await apiClient.get<InventoryMetricsDto>("/vendor/analytics/inventory-metrics");
        return response.data;
      },
      staleTime: 10 * 60 * 1000,
    });
  };

  /**
   * Get revenue breakdown by various dimensions
   * Categories, payment methods, shipping methods, time of day
   */
  const useGetRevenueBreakdown = () => {
    return useQuery<RevenueBreakdownDto>({
      queryKey: ["vendor", "analytics", "revenue-breakdown"],
      queryFn: async () => {
        const response = await apiClient.get<RevenueBreakdownDto>("/vendor/analytics/revenue-breakdown");
        return response.data;
      },
      staleTime: 15 * 60 * 1000,
    });
  };

  /**
   * Get performance metrics
   * Order fulfillment, customer service, and quality metrics
   */
  const useGetPerformanceMetrics = () => {
    return useQuery<PerformanceMetricsDto>({
      queryKey: ["vendor", "analytics", "performance-metrics"],
      queryFn: async () => {
        const response = await apiClient.get<PerformanceMetricsDto>("/vendor/analytics/performance-metrics");
        return response.data;
      },
      staleTime: 30 * 60 * 1000,
    });
  };

  /**
   * Get recent activity feed
   * Recent orders, reviews, products, and timeline
   */
  const useGetRecentActivity = () => {
    return useQuery<RecentActivityDto>({
      queryKey: ["vendor", "analytics", "recent-activity"],
      queryFn: async () => {
        const response = await apiClient.get<RecentActivityDto>("/vendor/analytics/recent-activity");
        return response.data;
      },
      staleTime: 2 * 60 * 1000, // 2 minutes
      refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
    });
  };

  /**
   * Get dashboard alerts and notifications
   * Low stock, new orders, performance warnings, etc.
   */
  const useGetDashboardAlerts = () => {
    return useQuery<DashboardAlertsDto>({
      queryKey: ["vendor", "analytics", "dashboard-alerts"],
      queryFn: async () => {
        const response = await apiClient.get<DashboardAlertsDto>("/vendor/analytics/dashboard-alerts");
        return response.data;
      },
      staleTime: 1 * 60 * 1000, // 1 minute
      refetchInterval: 3 * 60 * 1000, // Refresh every 3 minutes
    });
  };

  /**
   * Get comparison data between periods
   * Compare current period vs previous period
   */
  const useGetComparisonData = (period: TrendPeriod = "30days") => {
    return useQuery<ComparisonDataDto>({
      queryKey: ["vendor", "analytics", "comparison", period],
      queryFn: async () => {
        const response = await apiClient.get<ComparisonDataDto>("/vendor/analytics/comparison", {
          params: { period },
        });
        return response.data;
      },
      staleTime: 10 * 60 * 1000,
    });
  };

  /**
   * Get filtered analytics data
   * Apply custom filters to analytics queries
   */
  const useGetFilteredAnalytics = (filters: AnalyticsFilterDto) => {
    return useQuery<VendorDashboardStatsDto>({
      queryKey: ["vendor", "analytics", "filtered", filters],
      queryFn: async () => {
        const response = await apiClient.get<VendorDashboardStatsDto>("/vendor/analytics/filtered", {
          params: filters,
        });
        return response.data;
      },
      enabled: Object.keys(filters).length > 0,
      staleTime: 5 * 60 * 1000,
    });
  };

  return {
    // Dashboard Statistics
    useGetDashboardStats,
    useGetSalesTrend,
    useGetComparisonData,

    // Performance Analytics
    useGetProductPerformance,
    useGetCategoryPerformance,
    useGetRevenueBreakdown,
    useGetPerformanceMetrics,

    // Customer Analytics
    useGetCustomerInsights,

    // Inventory Analytics
    useGetInventoryMetrics,

    // Activity & Alerts
    useGetRecentActivity,
    useGetDashboardAlerts,

    // Filtered Data
    useGetFilteredAnalytics,
  };
}
