import {
  DetailDto,
} from "@lapsi/shared/models/base/base-dtos";
import { z } from "zod";

export const OrderFields = z.object({
  fullname: z.string().min(1).max(200),
  address: z.string().nullish(),
  city: z.string().min(1),
  email: z.string().email(),
  notes: z.string().nullable().default(""),
  phoneno: z.string(),
  postalCode: z.string(),
  province: z.string(),
  orderStatus: z.enum([
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Canceled",
  ]),
});

export const OrderItemDto = z.object({
  id: z.number(),
  orderId: z.number(),
  productId: z.number().nullable(),
  variantId: z.number(),
  quantity: z.number(),
  pricePerUnit: z.number(),
  subtotal: z.number(),
  taxAmount: z.number(),
  discountAmount: z.number(),
  totalAmount: z.number(),
  status: z.string().nullable(),
  vendorName: z.string(),
  itemName: z.string(),
});
export type OrderItemDto = z.infer<typeof OrderItemDto>;

export const OrderDto = OrderFields.extend(DetailDto.shape).extend({
  id: z.number(),
});
export type OrderDto = z.infer<typeof OrderDto>;

export const OrderDetailInfo = z.object({
  detail: OrderDto,
  items: z.array(OrderItemDto),
});
export type OrderDetailInfo = z.infer<typeof OrderDetailInfo>;
