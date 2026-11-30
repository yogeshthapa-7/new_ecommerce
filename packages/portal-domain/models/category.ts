import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const CategoryFields = z.object({
  parentCategoryId: z.coerce
    .number()
    .int()
    .nullish()
    .meta({ 
      type: "foreignKey", 
      table: "Category", 
      label: "Parent Category",
      endpoint: "category",
      searchKey: "name",
      displayKey: "name",
      valueKey: "id"
    }),
  name: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  imageUrl: z.url().min(1).max(500).meta({ label: "Image URL", type: "image" }),
  slug: z.string().max(200).optional(),
  status: z.string().max(20).optional(),
  displayOrder: z.coerce.number().int().nullish(),
  metaTitle: z.string().max(255).optional(),
  metaDescription: z.string().max(500).optional(),
  metaKeywords: z.string().max(255).optional(),
});
//Export Zod objects for validations and parsings
export const CategoryDto = CategoryFields.extend(DetailDto.shape);

export const CreateCategoryDto = CategoryFields.extend(CreateDto.shape);
export const UpdateCategoryDto = CategoryFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type CategoryDto = z.infer<typeof CategoryDto>;
export type CategoryListDto = z.infer<typeof CategoryDto>;
export type CreateCategoryDto = z.infer<typeof CreateCategoryDto>;
export type UpdateCategoryDto = z.infer<typeof UpdateCategoryDto>;

export const DefaultCategory: CategoryDto = {
  name: "",
  imageUrl: "",
  description: "",
  slug: "",
  status: "",
  displayOrder: 0,
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  ...DefaultMetadata,
};
