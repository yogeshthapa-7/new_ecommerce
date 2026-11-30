/**
 * Vendor Analytics & Dashboard Models
 *
 * TypeScript types for vendor dashboard analytics, statistics, and insights.
 */

// ============================================================================
// DASHBOARD STATISTICS
// ============================================================================

export interface VendorDashboardStatsDto {
  // Sales KPIs
  todaySales: number;
  yesterdaySales: number;
  weekSales: number;
  monthSales: number;
  yearSales: number;
  todaySalesChange: number; // % change from yesterday
  weekSalesChange: number; // % change from last week
  monthSalesChange: number; // % change from last month

  // Order KPIs
  todayOrders: number;
  weekOrders: number;
  monthOrders: number;
  pendingOrders: number;
  processingOrders: number;

  // Revenue KPIs
  averageOrderValue: number;
  totalRevenue: number;
  netRevenue: number; // After commission
  totalCommission: number;

  // Performance KPIs
  fulfillmentRate: number; // % of orders fulfilled on time
  averageDeliveryTime: number; // In days
  customerRating: number; // Average rating
  returnRate: number; // % of orders returned
  cancellationRate: number; // % of orders cancelled

  // Product KPIs
  totalProducts: number;
  activeProducts: number;
  outOfStockProducts: number;
  lowStockProducts: number;

  // Customer KPIs
  totalCustomers: number;
  newCustomers: number; // This month
  repeatCustomerRate: number; // %
  customerLifetimeValue: number; // Average
}

// ============================================================================
// SALES TREND DATA
// ============================================================================

export interface SalesTrendDto {
  timeSeries: SalesTrendDataPoint[];
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  peakDay: string;
  peakDaySales: number;
}

export interface SalesTrendDataPoint {
  date: string; // ISO date string
  sales: number;
  orders: number;
  revenue: number;
  commission: number;
  netRevenue: number;
}

export type TrendPeriod = "7days" | "30days" | "90days" | "1year";

export const TrendPeriodLabels: Record<TrendPeriod, string> = {
  "7days": "Last 7 Days",
  "30days": "Last 30 Days",
  "90days": "Last 90 Days",
  "1year": "Last Year",
};

// ============================================================================
// PRODUCT PERFORMANCE
// ============================================================================

export interface ProductPerformanceDto {
  topProducts: TopProductDto[];
  totalProductsSold: number;
  totalProductRevenue: number;
  averageProductRating: number;
}

export interface TopProductDto {
  productId: number;
  productName: string;
  productImage?: string;
  categoryName: string;
  unitsSold: number;
  revenue: number;
  averageRating: number;
  reviewCount: number;
  stockLevel: number;
  isLowStock: boolean;
  trendDirection: "up" | "down" | "stable";
  trendPercentage: number; // % change from previous period
}

// ============================================================================
// CATEGORY PERFORMANCE
// ============================================================================

export interface CategoryPerformanceDto {
  categories: CategoryStatsDto[];
  topCategory: string;
  topCategoryRevenue: number;
}

export interface CategoryStatsDto {
  categoryId: number;
  categoryName: string;
  productCount: number;
  totalSales: number;
  totalRevenue: number;
  averagePrice: number;
  shareOfRevenue: number; // % of total revenue
}

// ============================================================================
// CUSTOMER INSIGHTS
// ============================================================================

export interface CustomerInsightsDto {
  topCustomers: TopCustomerDto[];
  customerDemographics: CustomerDemographicDto;
  customerBehavior: CustomerBehaviorDto;
}

export interface TopCustomerDto {
  customerId: number;
  customerName: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderDate: string;
  lifetimeValue: number;
  customerSince: string;
}

export interface CustomerDemographicDto {
  locationBreakdown: LocationStatsDto[];
  genderBreakdown?: GenderStatsDto[];
  ageGroupBreakdown?: AgeGroupStatsDto[];
}

export interface LocationStatsDto {
  province: string;
  city?: string;
  customerCount: number;
  orderCount: number;
  revenue: number;
  shareOfRevenue: number;
}

export interface GenderStatsDto {
  gender: string;
  customerCount: number;
  shareOfCustomers: number;
}

export interface AgeGroupStatsDto {
  ageGroup: string;
  customerCount: number;
  shareOfCustomers: number;
}

export interface CustomerBehaviorDto {
  repeatCustomerRate: number;
  averageOrderFrequency: number; // Orders per month
  averageCartSize: number; // Items per order
  peakShoppingHours: number[]; // Hours of day (0-23)
  peakShoppingDays: string[]; // Days of week
}

// ============================================================================
// INVENTORY METRICS
// ============================================================================

export interface InventoryMetricsDto {
  totalProducts: number;
  totalStockValue: number;
  averageStockValue: number;
  lowStockItems: LowStockItemDto[];
  outOfStockItems: OutOfStockItemDto[];
  topMovingProducts: TopMovingProductDto[];
  slowMovingProducts: SlowMovingProductDto[];
  inventoryTurnoverRate: number; // Times per year
  daysOfInventoryOnHand: number; // Average days
}

export interface LowStockItemDto {
  productId: number;
  productName: string;
  currentStock: number;
  reorderLevel: number;
  averageDailySales: number;
  daysUntilStockout: number;
}

export interface OutOfStockItemDto {
  productId: number;
  productName: string;
  lastStockDate: string;
  lostSalesEstimate: number;
  reorderRecommended: boolean;
}

export interface TopMovingProductDto {
  productId: number;
  productName: string;
  unitsSold: number;
  turnoverRate: number;
  daysOfStock: number;
}

export interface SlowMovingProductDto {
  productId: number;
  productName: string;
  currentStock: number;
  daysSinceLastSale: number;
  stockValue: number;
}

// ============================================================================
// REVENUE BREAKDOWN
// ============================================================================

export interface RevenueBreakdownDto {
  byCategory: CategoryRevenueDto[];
  byPaymentMethod: PaymentMethodRevenueDto[];
  byShippingMethod: ShippingMethodRevenueDto[];
  byTimeOfDay: TimeOfDayRevenueDto[];
}

export interface CategoryRevenueDto {
  categoryName: string;
  revenue: number;
  orders: number;
  shareOfRevenue: number;
}

export interface PaymentMethodRevenueDto {
  paymentMethod: string;
  revenue: number;
  orders: number;
  shareOfRevenue: number;
}

export interface ShippingMethodRevenueDto {
  shippingMethod: string;
  revenue: number;
  orders: number;
  shareOfRevenue: number;
}

export interface TimeOfDayRevenueDto {
  hour: number;
  revenue: number;
  orders: number;
}

// ============================================================================
// PERFORMANCE METRICS
// ============================================================================

export interface PerformanceMetricsDto {
  orderFulfillment: OrderFulfillmentMetricsDto;
  customerService: CustomerServiceMetricsDto;
  qualityMetrics: QualityMetricsDto;
}

export interface OrderFulfillmentMetricsDto {
  averageProcessingTime: number; // Hours
  averageShippingTime: number; // Days
  averageDeliveryTime: number; // Days
  onTimeDeliveryRate: number; // %
  lateDeliveryRate: number; // %
  orderAccuracyRate: number; // %
}

export interface CustomerServiceMetricsDto {
  averageResponseTime: number; // Hours
  resolutionRate: number; // %
  customerSatisfactionScore: number; // 1-5
  reviewCount: number;
  averageRating: number;
  positiveReviewRate: number; // %
}

export interface QualityMetricsDto {
  returnRate: number; // %
  refundRate: number; // %
  defectRate: number; // %
  customerComplaintRate: number; // %
}

// ============================================================================
// RECENT ACTIVITY
// ============================================================================

export interface RecentActivityDto {
  recentOrders: RecentOrderDto[];
  recentReviews: RecentReviewDto[];
  recentProducts: RecentProductDto[];
  activityTimeline: ActivityTimelineDto[];
}

export interface RecentOrderDto {
  orderId: number;
  orderNumber: string;
  customerName: string;
  total: number;
  status: string;
  createdAt: string;
}

export interface RecentReviewDto {
  reviewId: number;
  productName: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface RecentProductDto {
  productId: number;
  productName: string;
  action: "created" | "updated" | "sold_out" | "restocked";
  timestamp: string;
}

export interface ActivityTimelineDto {
  id: string;
  type: "order" | "review" | "product" | "payout" | "alert";
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

// ============================================================================
// ALERTS & NOTIFICATIONS
// ============================================================================

export interface DashboardAlertsDto {
  alerts: DashboardAlertDto[];
  unreadCount: number;
}

export interface DashboardAlertDto {
  id: number;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  actionRequired: boolean;
  actionUrl?: string;
  actionLabel?: string;
  createdAt: string;
  isRead: boolean;
}

export type AlertType =
  | "low_stock"
  | "out_of_stock"
  | "new_order"
  | "order_issue"
  | "new_review"
  | "negative_review"
  | "payout_processed"
  | "payout_failed"
  | "kyc_required"
  | "performance_warning";

export type AlertSeverity = "info" | "warning" | "error" | "success";

export const AlertSeverityColors: Record<AlertSeverity, string> = {
  info: "bg-blue-100 text-blue-800 border-blue-300",
  warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
  error: "bg-red-100 text-red-800 border-red-300",
  success: "bg-green-100 text-green-800 border-green-300",
};

// ============================================================================
// COMPARISON DATA
// ============================================================================

export interface ComparisonDataDto {
  currentPeriod: PeriodStatsDto;
  previousPeriod: PeriodStatsDto;
  percentageChange: number;
  trend: "up" | "down" | "stable";
}

export interface PeriodStatsDto {
  startDate: string;
  endDate: string;
  sales: number;
  orders: number;
  revenue: number;
  customers: number;
}

// ============================================================================
// FILTER OPTIONS
// ============================================================================

export interface AnalyticsFilterDto {
  period?: TrendPeriod;
  startDate?: string;
  endDate?: string;
  categoryId?: number;
  productId?: number;
  province?: string;
  city?: string;
}

// ============================================================================
// CHART DATA TYPES
// ============================================================================

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface LineChartData {
  labels: string[];
  datasets: LineChartDataset[];
}

export interface LineChartDataset {
  label: string;
  data: number[];
  borderColor: string;
  backgroundColor: string;
  fill?: boolean;
}

export interface PieChartData {
  labels: string[];
  data: number[];
  colors: string[];
}

export interface BarChartData {
  labels: string[];
  datasets: BarChartDataset[];
}

export interface BarChartDataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderColor?: string;
}
