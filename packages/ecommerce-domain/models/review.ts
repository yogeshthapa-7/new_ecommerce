import z from "zod/v4";
import {
  CreateDto,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const ReviewFields = z.object({
  productId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "Product",
    label: "Product",
    endpoint: "product",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
    required: true,
  }),
  customerId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "Customer",
    label: "Customer",
    endpoint: "customer",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
    required: true,
  }),
  orderId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Order",
    label: "Order",
    endpoint: "order",
    searchKey: "orderNumber",
    displayKey: "orderNumber",
    valueKey: "id",
  }),
  rating: z.coerce.number().int().min(1).max(5).meta({
    label: "Rating",
    type: "number",
    placeholder: "Enter rating (1-5)",
    required: true,
  }),
  title: z.string().min(1).max(200).meta({
    label: "Review Title",
    placeholder: "Enter review title",
    required: true,
  }),
  comment: z.string().max(2000).meta({
    label: "Comment",
    type: "textarea",
    placeholder: "Enter your review comment",
    required: true,
  }),
  isVerifiedPurchase: z.boolean().default(false).meta({
    label: "Verified Purchase",
    type: "checkbox",
  }),
  images: z.string().nullish().meta({
    label: "Review Images",
    type: "file",
  }),
  helpfulCount: z.coerce.number().int().default(0).meta({
    label: "Helpful Count",
    type: "number",
  }),
  status: z.string().max(20).nullish().meta({
    label: "Status",
    type: "select",
    placeholder: "Select status",
    options: ["pending", "approved", "rejected"],
  }),
});

//Export Zod objects for validations and parsings
export const ReviewDto = ReviewFields.extend(DetailDto.shape).extend({
  productName: z.string().meta({ label: "Product Name" }),
  customerName: z.string().meta({ label: "Customer Name" }),
});

export const CreateReviewDto = ReviewFields.extend(CreateDto.shape).omit({
  helpfulCount: true,
});

export const UpdateReviewDto = ReviewFields.extend(UpdateDto.shape).omit({
  helpfulCount: true,
});

//Export types here to use for Generics<T>
export type ReviewDto = z.infer<typeof ReviewDto>;
export type ReviewListDto = z.infer<typeof ReviewDto>;
export type CreateReviewDto = z.infer<typeof CreateReviewDto>;
export type UpdateReviewDto = z.infer<typeof UpdateReviewDto>;
