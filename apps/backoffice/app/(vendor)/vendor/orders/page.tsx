"use client";

import {
  OrderListDto,
  OrderStatusColors,
  OrderStatusOptions,
} from "@lapsi/ecommerce-domain/models/vendor-order";
import { useVendorOrdersApi } from "@lapsi/shared/hooks/use-vendor-orders-api";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import { formatCurrency } from "@lapsi/shared/utils/format";
import IndexTable from "@lapsi/ui/blocks/crud/index-table";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@lapsi/ui/components/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import {
  CheckCircle,
  Clock,
  DollarSign,
  Package,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function VendorOrdersPage() {
  const pathname = usePathname();
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Fetch order statistics
  const { useGetStats } = useVendorOrdersApi();
  const { data: stats, isLoading: statsLoading } = useGetStats();
  // Table columns definition
  const tableCols: ExtendedColumnDef<OrderListDto>[] = [
    {
      id: "orderNumber",
      accessorKey: "orderNumber",
      title: "Order #",
      type: "text",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: false,
      linkUrl: "/vendor/orders",
      cell: ({ row }) => (
        <Link
          href={`${pathname}/${row.original.id}`}
          className="font-medium text-blue-600 hover:underline"
        >
          {row.original.orderNumber}
        </Link>
      ),
    },
    {
      id: "customerName",
      accessorKey: "customerName",
      title: "Customer",
      type: "text",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "orderDate",
      accessorKey: "orderDate",
      title: "Order Date",
      type: "date",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
      cell: ({ row }) => {
        const date = new Date(row.original.orderDate);
        return date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      },
    },
    {
      id: "itemCount",
      accessorKey: "itemCount",
      title: "Items",
      type: "number",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
      cell: ({ row }) => (
        <div className="text-center">{row.original.itemCount}</div>
      ),
    },
    {
      id: "totalAmount",
      accessorKey: "totalAmount",
      title: "Total Amount",
      type: "number",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
      cell: ({ row }) => (
        <div className="font-medium">
          {formatCurrency(row.original.totalAmount)}
        </div>
      ),
    },
    {
      id: "vendorAmount",
      accessorKey: "vendorAmount",
      title: "Your Earning",
      type: "number",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
      cell: ({ row }) => (
        <div className="font-semibold text-green-600">
          {formatCurrency(row.original.vendorAmount)}
        </div>
      ),
    },
    {
      id: "status",
      accessorKey: "vendorStatus",
      title: "Status",
      type: "text",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
      cell: ({ row }) => {
        const status = row.original.vendorStatus || row.original.status;
        const colorClass = OrderStatusColors[status] || "bg-gray-100 text-gray-800";
        return (
          <Badge variant="outline" className={colorClass}>
            {status}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      title: "",
      type: "action",
      size: 32,
      cell: ({ row }) => (
        <Link href={`${pathname}/${row.original.id}`}>
          <Button variant="ghost" size="sm">
            View
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <BreadcrumbSection />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {statsLoading ? "..." : stats?.totalOrders || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {statsLoading ? "..." : stats?.pendingOrders || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {statsLoading ? "..." : stats?.processingOrders || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {statsLoading ? "..." : stats?.completedOrders || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">
              {statsLoading ? "..." : formatCurrency(stats?.vendorRevenue || 0)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Total: {statsLoading ? "..." : formatCurrency(stats?.totalRevenue || 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px]">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              {OrderStatusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Orders Table */}
      <IndexTable
        tableColumns={tableCols}
        apiName="vendor/orders"
      />
    </div>
  );
}
