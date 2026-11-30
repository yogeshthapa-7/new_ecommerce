
import z from "zod/v4";
import { CreateDto, DefaultMetadata, DetailDto, UpdateDto } from "@lapsi/shared/models/base/base-dtos";

export const ProductTagFields = z.object({
  name: z.string().min(1).max(100),
});

export const ProductTagDto = ProductTagFields.extend(DetailDto.shape);
export const CreateProductTagDto = ProductTagFields.extend(CreateDto.shape);
export const UpdateProductTagDto = ProductTagFields.extend(UpdateDto.shape);

export type ProductTagDto = z.infer<typeof ProductTagDto>;
export type CreateProductTagDto = z.infer<typeof CreateProductTagDto>;  
export type UpdateProductTagDto = z.infer<typeof UpdateProductTagDto>;
export type ProductTagListDto = z.infer<typeof ProductTagDto>;

export const DefaultProductTag: ProductTagDto = {
  name: "",
  ...DefaultMetadata,
};