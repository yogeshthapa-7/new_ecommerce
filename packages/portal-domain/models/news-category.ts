import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  ListDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const NewsCategoryFields = z.object({
  name: z.string().min(1).max(250).meta({ label: "Name" }),
  nameLocalized: z.string().optional().meta({ label: "Localized Name" }),
  slug: z.string().min(1).regex(/^[a-zA-Z0-9_-]+$/, "Slug can only contain letters, numbers, dashes, and underscores").meta({ label: "Slug" }),
  color: z.string().optional().meta({ label: "Color", type: "color" }),
  description: z.string().optional().meta({ label: "Description" }),
  descriptionLocalized: z
    .string()
    .optional()
    .meta({ label: "Localized Description" }),
  icon: z.string().optional().meta({ label: "Icon" }),
  parentCategoryId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "NewsCategory",
    label: "Parent Category",
    endpoint: "NewsCategory",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  sortOrder: z.coerce.number().int().nullish().meta({ label: "Sort Order" }),
});

//Create single object with the core fields of the entity
export const NewsCategoryListDto = ListDto.extend({
  name: z.string().min(1).max(250).meta({ label: "Name" }),
  slug: z.string().min(1).meta({ label: "Slug" }),
  color: z.string().optional().meta({ label: "Color", type: "color" }),
  icon: z.string().optional().meta({ label: "Icon" }),
  sortOrder: z.coerce.number().int().nullish().meta({ label: "Sort Order" }),
  parentCategoryName: z.string().optional().meta({ label: "Parent Category" }),
});

export const DefaultNewsCategory: NewsCategoryDto = {
  name: "",
  slug: "",
  sortOrder: 0,
  nameLocalized: "",
  color: "",
  description: "",
  descriptionLocalized: "",
  icon: "",
  parentCategoryId: null,
  ...DefaultMetadata,
};

//Export Zod objects for validations and parsings
export const NewsCategoryDto = NewsCategoryFields.extend({
  parentCategoryName: z.string().optional().meta({ label: "Parent Category" }),
})
  .extend(DetailDto.shape)
  .omit({ parentCategoryId: true }); //omit parentCategoryId from detail view, show parentCategoryName instead

export const CreateNewsCategoryDto = NewsCategoryFields.extend(CreateDto.shape);
export const UpdateNewsCategoryDto = NewsCategoryFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type NewsCategoryDto = z.infer<typeof NewsCategoryDto>;
export type ListNewsCategoryDto = z.infer<typeof NewsCategoryListDto>;
export type CreateNewsCategoryDto = z.infer<typeof CreateNewsCategoryDto>;
export type UpdateNewsCategoryDto = z.infer<typeof UpdateNewsCategoryDto>;
