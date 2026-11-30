import {
  CreateDto,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const CategoryFields = z.object({
  parentCategoryId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Category",
    label: "Parent Category",
    endpoint: "category",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  name: z.string().trim().min(1).max(200).meta({
    label: "Category Name",
    placeholder: "Enter category name",
    required: true,
  }),
  description: z.string().trim().max(1000).nullish().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter category description",
  }),
  imageGuid: z.string().trim().nullish().meta({
    type: "file",
    maxFiles: 2,
    allowedExtensions: ".jpg,.jpeg,.png,.pdf,.doc,.docx",
    label: "Category Image",
    placeholder: "Upload category image",
  }),
  imageUrl: z.url().trim().min(1).max(500).nullish().meta({
    label: "Image URL",
    type: "image",
    placeholder: "Enter image URL",
    required: true,
  }),
  slug: z.string().trim().max(200).nullish().meta({
    label: "Slug",
    placeholder: "Enter URL-friendly slug",
  }),
  status: z
    .string()
    .max(20)
    .nullish()
    .meta({
      label: "Status",
      type: "select",
      placeholder: "Select status",
      options: ["active", "inactive", "draft"],
    }),
  displayOrder: z.coerce.number().int().nullish().meta({
    label: "Display Order",
    type: "number",
    placeholder: "Enter display order",
  }),
  metaTitle: z.string().max(255).nullish().meta({
    label: "Meta Title",
    placeholder: "Enter meta title for SEO",
  }),
  metaDescription: z.string().max(500).nullish().meta({
    label: "Meta Description",
    type: "textarea",
    placeholder: "Enter meta description for SEO",
  }),
  metaKeywords: z.string().max(255).nullish().meta({
    label: "Meta Keywords",
    placeholder: "Enter meta keywords (comma-separated)",
  }),
});
//Export Zod objects for validations and parsings
export const CategoryDto = CategoryFields.extend(DetailDto.shape).extend({
  id: z.number(),
  parentCategoryName: z.string().nullish(),
});

export const CreateCategoryDto = CategoryFields.extend(CreateDto.shape);
export const UpdateCategoryDto = CategoryFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type CategoryDto = z.infer<typeof CategoryDto>;
export type CategoryListDto = z.infer<typeof CategoryDto>;
export type CreateCategoryDto = z.infer<typeof CreateCategoryDto>;
export type UpdateCategoryDto = z.infer<typeof UpdateCategoryDto>;
