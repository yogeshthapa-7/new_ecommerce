"use client";

import { useState } from "react";
import { useVendorAnalyticsApi } from "@lapsi/ecommerce-domain/hooks/use-vendor-analytics-api";
import { Card } from "@lapsi/ui/components/card";
import { Button } from "@lapsi/ui/components/button";
import { Badge } from "@lapsi/ui/components/badge";
import { Separator } from "@lapsi/ui/components/separator";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@lapsi/ui/components/select";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Star,
  AlertCircle,
  Clock,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Eye,
  Settings,
  RefreshCw,
} from "lucide-react";
import { formatCurrency, formatNumber, formatDateTime } from "@lapsi/shared/utils/format";
import { Alert, AlertDescription } from "@lapsi/ui/components/alert";
import type { TrendPeriod } from "@lapsi/ecommerce-domain/models/vendor-analytics";
import { TrendPeriodLabels } from "@lapsi/ecommerce-domain/models/vendor-analytics";
import Link from "next/link";

export default function VendorDashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<TrendPeriod>("30days");

  const {
    useGetDashboardStats,
    useGetSalesTrend,
    useGetProductPerformance,
    useGetRecentActivity,
    useGetDashboardAlerts,
  } = useVendorAnalyticsApi();

  const { data: stats, isLoading: loadingStats, refetch: refetchStats } = useGetDashboardStats();
  const { data: salesTrend, isLoading: loadingTrend } = useGetSalesTrend(selectedPeriod);
  const { data: productPerf, isLoading: loadingProducts } = useGetProductPerformance(5);
  const { data: recentActivity } = useGetRecentActivity();
  const { data: alerts } = useGetDashboardAlerts();

  if (loadingStats) {
    return (
      <div className="space-y-6 p-6">
        <SkeletonCard />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-gray-600" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-600";
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your business overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => refetchStats()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Link href="/vendor/settings">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </Link>
        </div>
      </div>

      {/* Critical Alerts */}
      {alerts && alerts.alerts.filter((a) => a.severity === "error" && !a.isRead).length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Urgent Action Required:</strong>
            <ul className="list-disc list-inside mt-2">
              {alerts.alerts
                .filter((a) => a.severity === "error" && !a.isRead)
                .slice(0, 3)
                .map((alert) => (
                  <li key={alert.id}>{alert.message}</li>
                ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Sales */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">Today's Sales</p>
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold">{formatCurrency(stats?.todaySales || 0)}</p>
          <div className="flex items-center gap-1 mt-2">
            {getTrendIcon(stats?.todaySalesChange || 0)}
            <span className={`text-sm ${getTrendColor(stats?.todaySalesChange || 0)}`}>
              {stats?.todaySalesChange && stats.todaySalesChange > 0 ? "+" : ""}
              {stats?.todaySalesChange?.toFixed(1)}% from yesterday
            </span>
          </div>
        </Card>

        {/* This Week */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">This Week</p>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold">{formatCurrency(stats?.weekSales || 0)}</p>
          <div className="flex items-center gap-1 mt-2">
            {getTrendIcon(stats?.weekSalesChange || 0)}
            <span className={`text-sm ${getTrendColor(stats?.weekSalesChange || 0)}`}>
              {stats?.weekSalesChange && stats.weekSalesChange > 0 ? "+" : ""}
              {stats?.weekSalesChange?.toFixed(1)}% from last week
            </span>
          </div>
        </Card>

        {/* This Month */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">This Month</p>
            <BarChart3 className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold">{formatCurrency(stats?.monthSales || 0)}</p>
          <div className="flex items-center gap-1 mt-2">
            {getTrendIcon(stats?.monthSalesChange || 0)}
            <span className={`text-sm ${getTrendColor(stats?.monthSalesChange || 0)}`}>
              {stats?.monthSalesChange && stats.monthSalesChange > 0 ? "+" : ""}
              {stats?.monthSalesChange?.toFixed(1)}% from last month
            </span>
          </div>
        </Card>

        {/* Average Order Value */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">Avg Order Value</p>
            <ShoppingCart className="h-5 w-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold">{formatCurrency(stats?.averageOrderValue || 0)}</p>
          <p className="text-sm text-muted-foreground mt-2">{formatNumber(stats?.monthOrders || 0)} orders this month</p>
        </Card>
      </div>

      {/* Secondary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Pending Orders */}
        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
          <Link href="/vendor/orders?status=Pending">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatNumber(stats?.pendingOrders || 0)}</p>
                <p className="text-sm text-muted-foreground">Pending Orders</p>
              </div>
            </div>
          </Link>
        </Card>

        {/* Total Products */}
        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
          <Link href="/vendor/products">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatNumber(stats?.activeProducts || 0)}</p>
                <p className="text-sm text-muted-foreground">Active Products</p>
              </div>
            </div>
          </Link>
        </Card>

        {/* Customers */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{formatNumber(stats?.totalCustomers || 0)}</p>
              <p className="text-sm text-muted-foreground">Total Customers</p>
            </div>
          </div>
        </Card>

        {/* Customer Rating */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-100 rounded-lg">
              <Star className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.customerRating?.toFixed(1) || "0.0"}</p>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </div>
          </div>
        </Card>

        {/* Fulfillment Rate */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.fulfillmentRate?.toFixed(0) || "0"}%</p>
              <p className="text-sm text-muted-foreground">Fulfillment Rate</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sales Trend Chart Placeholder */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Sales Trend</h2>
              <Select value={selectedPeriod} onValueChange={(value: TrendPeriod) => setSelectedPeriod(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">{TrendPeriodLabels["7days"]}</SelectItem>
                  <SelectItem value="30days">{TrendPeriodLabels["30days"]}</SelectItem>
                  <SelectItem value="90days">{TrendPeriodLabels["90days"]}</SelectItem>
                  <SelectItem value="1year">{TrendPeriodLabels["1year"]}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator className="mb-4" />

            {loadingTrend ? (
              <div className="h-64 flex items-center justify-center">
                <p className="text-muted-foreground">Loading chart...</p>
              </div>
            ) : salesTrend ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <p className="text-2xl font-bold">{formatCurrency(salesTrend.totalSales)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold">{formatNumber(salesTrend.totalOrders)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Peak Day</p>
                    <p className="text-2xl font-bold">{formatCurrency(salesTrend.peakDaySales)}</p>
                  </div>
                </div>

                {/* Simple chart visualization - TODO: Replace with Recharts */}
                <div className="h-48 bg-gradient-to-t from-blue-100 to-transparent rounded-lg flex items-end justify-center">
                  <p className="text-muted-foreground mb-8">📊 Chart will be rendered here with Recharts</p>
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-muted-foreground">No data available</p>
              </div>
            )}
          </Card>

          {/* Top Products */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Top Performing Products</h2>
              <Link href="/vendor/products">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <Separator className="mb-4" />

            {loadingProducts ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : productPerf && productPerf.topProducts.length > 0 ? (
              <div className="space-y-3">
                {productPerf.topProducts.map((product, index) => (
                  <div
                    key={product.productId}
                    className="flex items-center gap-4 p-3 rounded-lg border hover:shadow-md transition-shadow"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl font-bold text-gray-400">
                        #{index + 1}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{product.productName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-muted-foreground">{product.categoryName}</span>
                        <Badge variant="outline" className="text-xs">
                          <Star className="h-3 w-3 mr-1 text-amber-500" />
                          {product.averageRating.toFixed(1)}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(product.revenue)}</p>
                      <p className="text-sm text-muted-foreground">{formatNumber(product.unitsSold)} sold</p>
                    </div>
                    <div>
                      {product.trendDirection === "up" && <TrendingUp className="h-5 w-5 text-green-600" />}
                      {product.trendDirection === "down" && <TrendingDown className="h-5 w-5 text-red-600" />}
                      {product.trendDirection === "stable" && <Minus className="h-5 w-5 text-gray-600" />}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>No product data available</p>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column (1/3 width) */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <Separator className="mb-4" />
            <div className="space-y-2">
              <Link href="/vendor/orders?status=New">
                <Button variant="outline" className="w-full justify-start">
                  <Eye className="h-4 w-4 mr-2" />
                  View New Orders
                  {stats && stats.pendingOrders > 0 && (
                    <Badge className="ml-auto bg-yellow-100 text-yellow-800">{stats.pendingOrders}</Badge>
                  )}
                </Button>
              </Link>
              <Link href="/vendor/products/add">
                <Button variant="outline" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </Link>
              <Link href="/vendor/finance">
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Request Payout
                </Button>
              </Link>
              <Link href="/vendor/settings/banking">
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Manage Settings
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <Separator className="mb-4" />

            {recentActivity && recentActivity.recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentActivity.recentOrders.slice(0, 5).map((order) => (
                  <div key={order.orderId} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <ShoppingCart className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">New order from {order.customerName}</p>
                      <p className="text-xs text-muted-foreground">{formatDateTime(order.createdAt)}</p>
                    </div>
                    <p className="text-sm font-semibold">{formatCurrency(order.total)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Clock className="h-8 w-8 mx-auto mb-2 opacity-20" />
                <p className="text-sm">No recent activity</p>
              </div>
            )}
          </Card>

          {/* Alerts & Warnings */}
          {alerts && alerts.alerts.filter((a) => a.severity === "warning" && !a.isRead).length > 0 && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                Warnings
              </h2>
              <Separator className="mb-4" />
              <div className="space-y-3">
                {alerts.alerts
                  .filter((a) => a.severity === "warning" && !a.isRead)
                  .slice(0, 3)
                  .map((alert) => (
                    <Alert key={alert.id} className="bg-yellow-50 border-yellow-200">
                      <AlertDescription className="text-sm">{alert.message}</AlertDescription>
                    </Alert>
                  ))}
              </div>
            </Card>
          )}

          {/* Low Stock Alert */}
          {stats && stats.lowStockProducts > 0 && (
            <Card className="p-6 border-orange-200 bg-orange-50">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                <h3 className="font-semibold text-orange-800">Low Stock Alert</h3>
              </div>
              <p className="text-sm text-orange-700">
                {formatNumber(stats.lowStockProducts)} {stats.lowStockProducts === 1 ? "product" : "products"} running
                low on stock
              </p>
              <Link href="/vendor/products?filter=lowStock">
                <Button variant="outline" size="sm" className="w-full mt-3 border-orange-300">
                  View Products
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
