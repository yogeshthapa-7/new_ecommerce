import { DetailDto } from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const OrderItemDetailPerVendorFields = z.object({
  itemName: z.string().min(1).max(200).meta({
    label: "Product Name",
  }),
  vendorName: z.string().nullish().meta({
    label: "Vendor Name",
  }),
  quantity: z.number().meta({
    label: "Quantity"
  }),
  pricePerUnit: z.number().meta({
    label: "Price",
  }),
  totalAmount: z.number().meta({
    label: "Total Amount",
  }),
});
//Export Zod objects for validations and parsings
export const OrderItemDetailPerVendorDto = OrderItemDetailPerVendorFields.extend(DetailDto.shape).extend({
  id: z.number(),
  //items: z.array<OrderItem>()
});

export type OrderItemDetailPerVendorDto = z.infer<typeof OrderItemDetailPerVendorDto>;

