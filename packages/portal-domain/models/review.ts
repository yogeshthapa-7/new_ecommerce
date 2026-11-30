import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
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
    valueKey: "id"
  }),
  customerId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "Customer",
    label: "Customer",
    endpoint: "customer",
    searchKey: "fullName",
    displayKey: "fullName",
    valueKey: "id"
  }),
  orderId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "Order",
    label: "Order",
    endpoint: "order",
    searchKey: "orderNumber",
    displayKey: "orderNumber",
    valueKey: "id"
  }),
  rating: z.coerce.number().int().min(1).max(5).meta({ label: "Rating" }),
  title: z.string().min(1).max(200).meta({ label: "Title" }),
  comment: z.string().min(1).max(1000).meta({ label: "Comment", type: "textarea" }),
  isVerifiedPurchase: z.boolean().default(false).meta({ label: "Verified Purchase", type: "checkbox" }),
});

//Export Zod objects for validations and parsings
export const ReviewDto = ReviewFields.extend(DetailDto.shape);

export const CreateReviewDto = ReviewFields.extend(CreateDto.shape);
export const UpdateReviewDto = ReviewFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type ReviewDto = z.infer<typeof ReviewDto>;
export type ListReviewDto = z.infer<typeof ReviewDto>;
export type CreateReviewDto = z.infer<typeof CreateReviewDto>;
export type UpdateReviewDto = z.infer<typeof UpdateReviewDto>;

export const DefaultReview: ReviewDto = {
  productId: 0,
  customerId: 0,
  orderId: 0,
  rating: 5,
  title: "",
  comment: "",
  isVerifiedPurchase: false,
  ...DefaultMetadata,
};

