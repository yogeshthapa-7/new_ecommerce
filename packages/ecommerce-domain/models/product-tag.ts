
import z from "zod/v4";
import { CreateDto, DetailDto, UpdateDto } from "@lapsi/shared/models/base/base-dtos";

export const ProductTagFields = z.object({
  name: z.string().min(1).max(100).meta({
    label: "Tag Name",
    placeholder: "Enter tag name",
    required: true,
  }),
  slug: z.string().max(100).nullish().meta({
    label: "Slug",
    placeholder: "Enter URL-friendly slug",
  }),
  description: z.string().max(500).nullish().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter tag description",
  }),
});

export const ProductTagDto = ProductTagFields.extend(DetailDto.shape);
export const CreateProductTagDto = ProductTagFields.extend(CreateDto.shape);
export const UpdateProductTagDto = ProductTagFields.extend(UpdateDto.shape);

export type ProductTagDto = z.infer<typeof ProductTagDto>;
export type CreateProductTagDto = z.infer<typeof CreateProductTagDto>;  
export type UpdateProductTagDto = z.infer<typeof UpdateProductTagDto>;
export type ProductTagListDto = z.infer<typeof ProductTagDto>;