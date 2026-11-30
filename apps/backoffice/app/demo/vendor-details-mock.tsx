// DEMO: Vendor Details Form
"use client";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Award,
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  Edit3,
  History,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Settings,
  Shield,
  ShoppingCart,
  Star,
  TrendingDown,
  TrendingUp,
  Truck,
  Users,
  XCircle,
} from "lucide-react";
import React, { useState } from "react";

const AdminVendorDetails = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [vendorStatus, setVendorStatus] = useState("active");

  // Comprehensive vendor data for admin view
  const vendor = {
    id: "VND-24-00847",
    name: "TechGlobal Solutions Inc.",
    legalName: "TechGlobal Solutions Incorporated",
    type: "Premium Supplier",
    tier: "Gold",
    status: "active",
    accountManager: "Sarah Chen",
    onboardingDate: "2023-03-15T00:00:00Z",
    lastActivity: "2024-07-25T14:30:00Z",
    taxId: "EIN: 12-3456789",
    businessLicense: "BL-2023-789456",

    // Contact & Location
    primaryContact: {
      name: "Michael Rodriguez",
      title: "Partnership Manager",
      email: "michael.r@techglobal.com",
      phone: "+1 (555) 987-6543",
      mobile: "+1 (555) 234-5678",
    },
    address: {
      street: "1247 Innovation Drive, Suite 300",
      city: "San Francisco",
      state: "CA",
      zipCode: "94105",
      country: "United States",
    },
    website: "www.techglobal-solutions.com",

    // Financial & Performance Metrics
    metrics: {
      totalRevenue: 2847650.0,
      monthlyRevenue: 245800.0,
      totalOrders: 15847,
      monthlyOrders: 1284,
      avgOrderValue: 179.5,
      commission: 12.5,
      payoutMethod: "Bank Transfer",
      nextPayout: "2024-07-30T00:00:00Z",
      pendingPayout: 18450.75,
    },

    // Product & Inventory
    products: {
      total: 847,
      active: 823,
      inactive: 18,
      outOfStock: 6,
      categories: ["Electronics", "Computing", "Accessories", "Software"],
    },

    // Performance Stats
    performance: {
      rating: 4.8,
      reviewCount: 3247,
      fulfillmentRate: 98.7,
      returnRate: 2.1,
      responseTime: 1.4, // hours
      disputeRate: 0.3,
      qualityScore: 94,
      deliveryScore: 96,
    },

    // Compliance & Verification
    compliance: {
      verified: true,
      taxVerified: true,
      insuranceVerified: true,
      kycCompleted: true,
      lastAudit: "2024-06-15T00:00:00Z",
      certifications: ["ISO 9001:2015", "SOC 2 Type 2", "PCI DSS Level 1"],
      documents: {
        businessLicense: "verified",
        taxCertificate: "verified",
        insurance: "expires_soon",
        bankDetails: "verified",
      },
    },

    // Risk & Flags
    riskLevel: "low",
    flags: [
      {
        type: "warning",
        message: "Insurance expires in 30 days",
        date: "2024-07-20T00:00:00Z",
        priority: "medium",
      },
    ],

    // Analytics Data
    analytics: {
      salesTrend: [
        { month: "Jan", sales: 185000, orders: 1024 },
        { month: "Feb", sales: 198000, orders: 1156 },
        { month: "Mar", sales: 212000, orders: 1243 },
        { month: "Apr", sales: 235000, orders: 1387 },
        { month: "May", sales: 248000, orders: 1456 },
        { month: "Jun", sales: 267000, orders: 1523 },
      ],
      topProducts: [
        { name: "Wireless Mouse Pro", sales: 15640, revenue: 78200 },
        { name: "USB-C Hub Elite", sales: 12340, revenue: 123400 },
        { name: "Bluetooth Headphones", sales: 9870, revenue: 197400 },
      ],
    },
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "suspended":
        return "bg-red-100 text-red-800 border-red-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "text-green-600 bg-green-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "high":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const StatusBadge = ({
    status,
    className = "",
  }: {
    status: string;
    className?: string;
  }) => (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(status)} ${className}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );

  const MetricCard = ({
    title,
    value,
    change,
    icon: Icon,
    trend,
  }: {
    title: string;
    value: string | number;
    change: string;
    icon: React.ComponentType<any>;
    trend: "up" | "down";
  }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div
              className={`flex items-center mt-2 text-sm ${trend === "up" ? "text-green-600" : "text-red-600"}`}
            >
              {trend === "up" ? (
                <TrendingUp className="w-4 h-4 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 mr-1" />
              )}
              {change}
            </div>
          )}
        </div>
        <div className="p-3 bg-blue-50 rounded-full">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-gray-900">
                Vendor Management
              </h1>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">{vendor.id}</span>
              <StatusBadge status={vendor.status} />
              <div
                className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(vendor.riskLevel)}`}
              >
                {vendor.riskLevel.toUpperCase()} RISK
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="w-4 h-4 mr-2 inline" />
                Export
              </button>
              <button className="px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                <Edit3 className="w-4 h-4 mr-2 inline" />
                Edit Vendor
              </button>
              <div className="relative">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      {vendor.flags.length > 0 && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-amber-600 mr-3" />
              <div className="flex-1">
                <p className="text-amber-800 font-medium">Action Required</p>
                <p className="text-amber-700 text-sm">
                  {vendor.flags[0]?.message}
                </p>
              </div>
              <button className="text-amber-600 hover:text-amber-800 text-sm font-medium">
                View Details
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Vendor Header Info */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                {vendor.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {vendor.name}
                </h2>
                <p className="text-gray-600 mb-2">{vendor.legalName}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Joined{" "}
                    {new Date(vendor.onboardingDate).toLocaleDateString()}
                  </span>
                  <span className="flex items-center">
                    <Activity className="w-4 h-4 mr-1" />
                    Last active{" "}
                    {new Date(vendor.lastActivity).toLocaleDateString()}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    Managed by {vendor.accountManager}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-right mr-4">
                <div className="flex items-center text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(vendor.performance.rating) ? "fill-current" : ""}`}
                    />
                  ))}
                  <span className="ml-1 text-sm font-semibold text-gray-900">
                    {vendor.performance.rating}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  {vendor.performance.reviewCount} reviews
                </p>
              </div>
              {vendor.compliance.verified && (
                <div className="bg-green-50 p-2 rounded-full">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Monthly Revenue"
            value={`$${vendor.metrics.monthlyRevenue.toLocaleString()}`}
            change="+12.5%"
            trend="up"
            icon={DollarSign}
          />
          <MetricCard
            title="Total Products"
            value={vendor.products.total}
            change="+23 this month"
            trend="up"
            icon={Package}
          />
          <MetricCard
            title="Fulfillment Rate"
            value={`${vendor.performance.fulfillmentRate}%`}
            change="+0.3%"
            trend="up"
            icon={Truck}
          />
          <MetricCard
            title="Response Time"
            value={`${vendor.performance.responseTime}h`}
            change="-0.2h"
            trend="up"
            icon={Clock}
          />
        </div>

        {/* Main Content Tabs */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "overview", label: "Overview", icon: BarChart3 },
                { id: "products", label: "Products", icon: Package },
                { id: "orders", label: "Orders", icon: ShoppingCart },
                { id: "compliance", label: "Compliance", icon: Shield },
                { id: "financials", label: "Financials", icon: CreditCard },
                {
                  id: "communications",
                  label: "Communications",
                  icon: MessageSquare,
                },
                { id: "audit-log", label: "Audit Log", icon: History },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Performance Overview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">
                    Performance Overview
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="font-medium text-gray-900 mb-4">
                          Key Performance Indicators
                        </h4>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Quality Score</span>
                            <div className="flex items-center">
                              <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                                <div
                                  className="bg-green-500 h-2 rounded-full"
                                  style={{
                                    width: `${vendor.performance.qualityScore}%`,
                                  }}
                                ></div>
                              </div>
                              <span className="font-semibold">
                                {vendor.performance.qualityScore}%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">
                              Delivery Score
                            </span>
                            <div className="flex items-center">
                              <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                                <div
                                  className="bg-blue-500 h-2 rounded-full"
                                  style={{
                                    width: `${vendor.performance.deliveryScore}%`,
                                  }}
                                ></div>
                              </div>
                              <span className="font-semibold">
                                {vendor.performance.deliveryScore}%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Return Rate</span>
                            <span className="font-semibold text-green-600">
                              {vendor.performance.returnRate}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Dispute Rate</span>
                            <span className="font-semibold text-green-600">
                              {vendor.performance.disputeRate}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="font-medium text-gray-900 mb-4">
                          Contact Information
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center">
                            <Users className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="font-medium text-gray-900">
                                {vendor.primaryContact.name}
                              </p>
                              <p className="text-sm text-gray-500">
                                {vendor.primaryContact.title}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Mail className="w-5 h-5 text-gray-400 mr-3" />
                            <span className="text-gray-700">
                              {vendor.primaryContact.email}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <Phone className="w-5 h-5 text-gray-400 mr-3" />
                            <span className="text-gray-700">
                              {vendor.primaryContact.phone}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                            <span className="text-gray-700">
                              {vendor.address.street}, {vendor.address.city},{" "}
                              {vendor.address.state}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="font-medium text-gray-900 mb-4">
                          Revenue Trend (6 Months)
                        </h4>
                        <div className="space-y-3">
                          {vendor.analytics.salesTrend
                            .slice(-3)
                            .map((data, index) => (
                              <div
                                key={index}
                                className="flex justify-between items-center"
                              >
                                <span className="text-gray-600">
                                  {data.month}
                                </span>
                                <div className="flex items-center">
                                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                                    <div
                                      className="bg-blue-500 h-2 rounded-full"
                                      style={{
                                        width: `${(data.sales / 300000) * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="font-semibold">
                                    ${(data.sales / 1000).toFixed(0)}k
                                  </span>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="font-medium text-gray-900 mb-4">
                          Top Performing Products
                        </h4>
                        <div className="space-y-3">
                          {vendor.analytics.topProducts.map(
                            (product, index) => (
                              <div
                                key={index}
                                className="flex justify-between items-center"
                              >
                                <div>
                                  <p className="font-medium text-gray-900">
                                    {product.name}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    {product.sales} units sold
                                  </p>
                                </div>
                                <span className="font-semibold">
                                  ${product.revenue.toLocaleString()}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "compliance" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Compliance & Verification
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Last Audit:</span>
                    <span className="text-sm font-medium">
                      {new Date(
                        vendor.compliance.lastAudit
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="bg-white border border-gray-200 rounded-lg">
                      <div className="p-6 border-b border-gray-200">
                        <h4 className="font-medium text-gray-900">
                          Verification Status
                        </h4>
                      </div>
                      <div className="p-6 space-y-4">
                        {[
                          {
                            label: "Business License",
                            status: vendor.compliance.documents.businessLicense,
                            key: "businessLicense",
                          },
                          {
                            label: "Tax Certificate",
                            status: vendor.compliance.documents.taxCertificate,
                            key: "taxCertificate",
                          },
                          {
                            label: "Insurance Coverage",
                            status: vendor.compliance.documents.insurance,
                            key: "insurance",
                          },
                          {
                            label: "Bank Details",
                            status: vendor.compliance.documents.bankDetails,
                            key: "bankDetails",
                          },
                          {
                            label: "KYC Verification",
                            status: vendor.compliance.kycCompleted
                              ? "verified"
                              : "pending",
                            key: "kyc",
                          },
                        ].map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                          >
                            <span className="font-medium text-gray-900">
                              {item.label}
                            </span>
                            <div className="flex items-center space-x-3">
                              {item.status === "verified" && (
                                <>
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                  <span className="text-green-600 font-medium">
                                    Verified
                                  </span>
                                </>
                              )}
                              {item.status === "expires_soon" && (
                                <>
                                  <AlertCircle className="w-5 h-5 text-amber-500" />
                                  <span className="text-amber-600 font-medium">
                                    Expires Soon
                                  </span>
                                </>
                              )}
                              {item.status === "pending" && (
                                <>
                                  <Clock className="w-5 h-5 text-gray-400" />
                                  <span className="text-gray-500 font-medium">
                                    Pending
                                  </span>
                                </>
                              )}
                              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                View
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Certifications
                      </h4>
                      <div className="space-y-3">
                        {vendor.compliance.certifications.map((cert, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                          >
                            <div className="flex items-center">
                              <Award className="w-4 h-4 text-green-600 mr-2" />
                              <span className="text-sm font-medium text-green-800">
                                {cert}
                              </span>
                            </div>
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Risk Assessment
                      </h4>
                      <div
                        className={`p-4 rounded-lg ${getRiskColor(vendor.riskLevel)}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">Risk Level</span>
                          <span className="font-bold uppercase">
                            {vendor.riskLevel}
                          </span>
                        </div>
                        <p className="text-sm">
                          Based on compliance status, performance metrics, and
                          historical data.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "financials" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Financial Overview
                  </h3>
                  <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                      Generate Report
                    </button>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                      Process Payout
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Revenue Summary
                      </h4>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-sm text-gray-500">Total Revenue</p>
                          <p className="text-2xl font-bold text-gray-900">
                            ${vendor.metrics.totalRevenue.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">
                            Monthly Revenue
                          </p>
                          <p className="text-2xl font-bold text-gray-900">
                            ${vendor.metrics.monthlyRevenue.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">
                            Average Order Value
                          </p>
                          <p className="text-xl font-semibold text-gray-900">
                            ${vendor.metrics.avgOrderValue}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">
                            Commission Rate
                          </p>
                          <p className="text-xl font-semibold text-gray-900">
                            {vendor.metrics.commission}%
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Payment Information
                      </h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                          <span className="font-medium text-gray-900">
                            Payout Method
                          </span>
                          <span className="text-gray-700">
                            {vendor.metrics.payoutMethod}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                          <span className="font-medium text-gray-900">
                            Next Payout Date
                          </span>
                          <span className="text-gray-700">
                            {new Date(
                              vendor.metrics.nextPayout
                            ).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                          <span className="font-medium text-gray-900">
                            Pending Payout
                          </span>
                          <span className="text-blue-600 font-bold">
                            ${vendor.metrics.pendingPayout.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Payment History
                      </h4>
                      <div className="space-y-3">
                        {[
                          {
                            date: "2024-07-15",
                            amount: 18450.75,
                            status: "completed",
                          },
                          {
                            date: "2024-06-30",
                            amount: 22340.5,
                            status: "completed",
                          },
                          {
                            date: "2024-06-15",
                            amount: 19875.25,
                            status: "completed",
                          },
                        ].map((payment, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center p-3 border border-gray-100 rounded-lg"
                          >
                            <div>
                              <p className="font-medium text-gray-900">
                                ${payment.amount.toLocaleString()}
                              </p>
                              <p className="text-sm text-gray-500">
                                {new Date(payment.date).toLocaleDateString()}
                              </p>
                            </div>
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              {payment.status}
                            </span>
                          </div>
                        ))}
                      </div>
                      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View All Payments
                      </button>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Financial Health
                      </h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">
                            Payment Reliability
                          </span>
                          <div className="flex items-center">
                            <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: "95%" }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">95%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Credit Score</span>
                          <span className="font-semibold text-green-600">
                            Excellent
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">
                            Outstanding Balance
                          </span>
                          <span className="font-semibold">$0.00</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "products" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Product Management
                  </h3>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <label className="text-sm text-gray-600">Filter:</label>
                      <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm">
                        <option>All Products</option>
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>Out of Stock</option>
                      </select>
                    </div>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                      Bulk Actions
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Products</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {vendor.products.total}
                        </p>
                      </div>
                      <Package className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Active</p>
                        <p className="text-2xl font-bold text-green-600">
                          {vendor.products.active}
                        </p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Inactive</p>
                        <p className="text-2xl font-bold text-gray-600">
                          {vendor.products.inactive}
                        </p>
                      </div>
                      <XCircle className="w-8 h-8 text-gray-600" />
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Out of Stock</p>
                        <p className="text-2xl font-bold text-red-600">
                          {vendor.products.outOfStock}
                        </p>
                      </div>
                      <AlertTriangle className="w-8 h-8 text-red-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">
                        Product Categories
                      </h4>
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Manage Categories
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      {vendor.products.categories.map((category, index) => (
                        <div
                          key={index}
                          className="p-4 bg-gray-50 rounded-lg text-center"
                        >
                          <p className="font-medium text-gray-900">
                            {category}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            {Math.floor(
                              vendor.products.total /
                                vendor.products.categories.length
                            )}{" "}
                            products
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Order Management
                  </h3>
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      placeholder="Search orders..."
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-64"
                    />
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                      Export Orders
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <MetricCard
                    title="Total Orders"
                    value={vendor.metrics.totalOrders.toLocaleString()}
                    change="+12.5%"
                    trend="up"
                    icon={ShoppingCart}
                  />
                  <MetricCard
                    title="Monthly Orders"
                    value={vendor.metrics.monthlyOrders.toLocaleString()}
                    change="+8.3%"
                    trend="up"
                    icon={TrendingUp}
                  />
                  <MetricCard
                    title="Avg Order Value"
                    value={`${vendor.metrics.avgOrderValue}`}
                    change="+$5.20"
                    trend="up"
                    icon={DollarSign}
                  />
                  <MetricCard
                    title="Fulfillment Rate"
                    value={`${vendor.performance.fulfillmentRate}%`}
                    change="+0.3%"
                    trend="up"
                    icon={CheckCircle}
                  />
                </div>

                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="p-6 border-b border-gray-200">
                    <h4 className="font-medium text-gray-900">Recent Orders</h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Order ID
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Customer
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {[
                          {
                            id: "ORD-2024-12847",
                            customer: "John Smith",
                            amount: 299.99,
                            status: "completed",
                            date: "2024-07-25",
                          },
                          {
                            id: "ORD-2024-12846",
                            customer: "Sarah Wilson",
                            amount: 149.5,
                            status: "processing",
                            date: "2024-07-25",
                          },
                          {
                            id: "ORD-2024-12845",
                            customer: "Mike Johnson",
                            amount: 89.99,
                            status: "shipped",
                            date: "2024-07-24",
                          },
                        ].map((order, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                              {order.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {order.customer}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              ${order.amount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={order.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(order.date).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <button className="text-blue-600 hover:text-blue-700 mr-3">
                                View
                              </button>
                              <button className="text-gray-600 hover:text-gray-700">
                                Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "communications" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Communications
                  </h3>
                  <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    <MessageSquare className="w-4 h-4 mr-2 inline" />
                    New Message
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="bg-white border border-gray-200 rounded-lg">
                      <div className="p-6 border-b border-gray-200">
                        <h4 className="font-medium text-gray-900">
                          Recent Communications
                        </h4>
                      </div>
                      <div className="divide-y divide-gray-200">
                        {[
                          {
                            type: "email",
                            subject: "Product approval required",
                            date: "2024-07-25T10:30:00Z",
                            status: "unread",
                            from: "system",
                          },
                          {
                            type: "message",
                            subject: "Question about bulk order discount",
                            date: "2024-07-24T15:45:00Z",
                            status: "read",
                            from: "vendor",
                          },
                          {
                            type: "notification",
                            subject: "Monthly performance report",
                            date: "2024-07-23T09:00:00Z",
                            status: "read",
                            from: "system",
                          },
                        ].map((comm, index) => (
                          <div key={index} className="p-6 hover:bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-3">
                                <div
                                  className={`w-2 h-2 rounded-full mt-2 ${comm.status === "unread" ? "bg-blue-600" : "bg-gray-300"}`}
                                ></div>
                                <div>
                                  <p className="font-medium text-gray-900">
                                    {comm.subject}
                                  </p>
                                  <p className="text-sm text-gray-500 mt-1">
                                    From: {comm.from} •{" "}
                                    {new Date(comm.date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                View
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Communication Stats
                      </h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Response Rate</span>
                          <span className="font-semibold">94%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">
                            Avg Response Time
                          </span>
                          <span className="font-semibold">
                            {vendor.performance.responseTime}h
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">
                            Messages This Month
                          </span>
                          <span className="font-semibold">23</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">
                        Quick Actions
                      </h4>
                      <div className="space-y-3">
                        <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                          Send Performance Report
                        </button>
                        <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                          Schedule Review Call
                        </button>
                        <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                          Request Documentation
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "audit-log" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Audit Log
                  </h3>
                  <div className="flex items-center space-x-3">
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                      <option>All Activities</option>
                      <option>Account Changes</option>
                      <option>Financial</option>
                      <option>Product Updates</option>
                    </select>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                      Export Log
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="divide-y divide-gray-200">
                    {[
                      {
                        action: "Status updated to Active",
                        user: "Sarah Chen",
                        timestamp: "2024-07-25T14:30:00Z",
                        type: "account",
                        details: "Vendor status changed from Pending to Active",
                      },
                      {
                        action: "Payout processed",
                        user: "System",
                        timestamp: "2024-07-25T10:00:00Z",
                        type: "financial",
                        details: "$18,450.75 sent via bank transfer",
                      },
                      {
                        action: "Product catalog updated",
                        user: "Michael Rodriguez",
                        timestamp: "2024-07-24T16:45:00Z",
                        type: "product",
                        details:
                          "23 new products added to Electronics category",
                      },
                      {
                        action: "Compliance documents reviewed",
                        user: "Sarah Chen",
                        timestamp: "2024-07-23T11:20:00Z",
                        type: "compliance",
                        details: "Insurance certificate approved",
                      },
                    ].map((log, index) => (
                      <div key={index} className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                                log.type === "account"
                                  ? "bg-blue-500"
                                  : log.type === "financial"
                                    ? "bg-green-500"
                                    : log.type === "product"
                                      ? "bg-purple-500"
                                      : "bg-orange-500"
                              }`}
                            >
                              {log.type === "account" && (
                                <Users className="w-4 h-4" />
                              )}
                              {log.type === "financial" && (
                                <DollarSign className="w-4 h-4" />
                              )}
                              {log.type === "product" && (
                                <Package className="w-4 h-4" />
                              )}
                              {log.type === "compliance" && (
                                <Shield className="w-4 h-4" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {log.action}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">
                                {log.details}
                              </p>
                              <p className="text-xs text-gray-500 mt-2">
                                By {log.user} •{" "}
                                {new Date(log.timestamp).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVendorDetails;
