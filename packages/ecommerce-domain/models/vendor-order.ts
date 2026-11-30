// models/vendor-order.ts
import { DetailDto } from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

// Order Item DTO
export const OrderItemDtoSchema = z.object({
  id: z.string(),
  orderId: z.string(),
  productId: z.string(),
  productName: z.string(),
  productSlug: z.string().optional(),
  productImageUrl: z.string().optional(),
  variantId: z.string().optional(),
  variantName: z.string().optional(),
  quantity: z.number(),
  unitPrice: z.number(),
  totalPrice: z.number(),
  discountAmount: z.number().optional(),
  taxAmount: z.number().optional(),
});

export type OrderItemDto = z.infer<typeof OrderItemDtoSchema>;

// Order DTO
export const OrderDtoSchema = z.object({
  id: z.string(),
  orderNumber: z.string(),
  vendorId: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  customerEmail: z.string(),
  customerPhone: z.string(),
  status: z.enum([
    "Pending",
    "Accepted",
    "Processing",
    "Packed",
    "Shipped",
    "Delivered",
    "Cancelled",
    "Rejected",
  ]),
  vendorStatus: z.enum([
    "New",
    "Accepted",
    "Processing",
    "ReadyToShip",
    "Shipped",
    "Completed",
    "Cancelled",
    "Rejected",
  ]).optional(),
  orderDate: z.string(),
  totalAmount: z.number(),
  commissionAmount: z.number(),
  vendorAmount: z.number(),
  taxAmount: z.number().optional(),
  discountAmount: z.number().optional(),
  shippingAddress: z.object({
    fullName: z.string(),
    phone: z.string(),
    addressLine1: z.string(),
    addressLine2: z.string().optional(),
    city: z.string(),
    province: z.string(),
    postalCode: z.string().optional(),
  }),
  items: z.array(OrderItemDtoSchema),
  notes: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
});

export type OrderDto = z.infer<typeof OrderDtoSchema>;

// Order List DTO (simplified for table display)
export const OrderListDtoSchema = z.object({
  id: z.number(),
  orderNumber: z.string(),
  customerName: z.string(),
  status: z.string(),
  vendorStatus: z.string().optional(),
  orderDate: z.string(),
  itemCount: z.number(),
  totalAmount: z.number(),
  vendorAmount: z.number(),
  commissionAmount: z.number(),
});

export type OrderListDto = z.infer<typeof OrderListDtoSchema>;

// Order Filter DTO
export const OrderFilterDtoSchema = z.object({
  status: z.string().optional(),
  vendorStatus: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  searchTerm: z.string().optional(),
  customerName: z.string().optional(),
  orderNumber: z.string().optional(),
});

export type OrderFilterDto = z.infer<typeof OrderFilterDtoSchema>;

// Order Stats DTO
export const OrderStatsDtoSchema = z.object({
  totalOrders: z.number(),
  pendingOrders: z.number(),
  processingOrders: z.number(),
  completedOrders: z.number(),
  totalRevenue: z.number(),
  vendorRevenue: z.number(),
});

export type OrderStatsDto = z.infer<typeof OrderStatsDtoSchema>;

// Status options for dropdowns
export const OrderStatusOptions = [
  { label: "All Orders", value: "All" },
  { label: "New", value: "New" },
  { label: "Accepted", value: "Accepted" },
  { label: "Processing", value: "Processing" },
  { label: "Ready to Ship", value: "ReadyToShip" },
  { label: "Shipped", value: "Shipped" },
  { label: "Delivered", value: "Delivered" },
  { label: "Cancelled", value: "Cancelled" },
  { label: "Rejected", value: "Rejected" },
];

// Status color mapping for badges
export const OrderStatusColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-800 border-blue-200",
  Accepted: "bg-green-100 text-green-800 border-green-200",
  Processing: "bg-yellow-100 text-yellow-800 border-yellow-200",
  ReadyToShip: "bg-purple-100 text-purple-800 border-purple-200",
  Shipped: "bg-indigo-100 text-indigo-800 border-indigo-200",
  Delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Cancelled: "bg-gray-100 text-gray-800 border-gray-200",
  Rejected: "bg-red-100 text-red-800 border-red-200",
};

// Legacy compatibility - keeping existing schema
export const OrderDetailPerVendorFields = z.object({
  customerName: z.string().min(1).max(200).meta({
    label: "Customer Name",
  }),
  productName: z.string().nullish().meta({
    label: "Product Name",
  }),
  address: z.string().min(1).meta({
    label: "Address",
  }),
  quantity: z.number().meta({
    label: "Quantity",
  }),
  pricePerUnit: z.number().meta({
    label: "Price",
  }),
  orderId: z.number()
});

export const OrderDetailPerVendorDto = OrderDetailPerVendorFields.extend(DetailDto.shape).extend({
  id: z.number(),
});

export type OrderDetailPerVendorDto = z.infer<typeof OrderDetailPerVendorDto>;
