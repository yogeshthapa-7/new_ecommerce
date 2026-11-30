import {
  CreateDto,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod";

//Create single object with the core fields of the entity
export const BannerFields = z.object({
  title: z.string().min(1).max(200).meta({
    label: "Title",
    placeholder: "Enter banner title",
    required: true,
  }),
  description: z.string().nullish().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter description",
  }),
  imageGuid: z.string().min(1).max(500).meta({
    label: "Image",
    type: "file",
    placeholder: "Browse image",
    required: true,
  }),
  targetUrl: z.string().url().max(500).nullish().meta({
    label: "Target URL",
    type: "url",
    placeholder: "Enter target URL",
  }),
  placement: z
    .string()
    .max(100)
    .nullish()
    .meta({
      label: "Placement",
      type: "select",
      placeholder: "Select placement",
      options: ["header", "sidebar", "footer", "popup"],
    }),
  displayOrder: z.coerce.number().int().nullish().meta({
    label: "Display Order",
    type: "number",
    placeholder: "Enter display order",
  }),
  startDate: z.coerce.date().nullish().meta({
    label: "Start Date",
    type: "date",
    required: true,
  }),
  endDate: z.coerce.date().nullish().meta({
    label: "End Date",
    type: "date",
    required: true,
  }),
  status: z
    .string()
    .max(50)
    .nullish()
    .meta({
      label: "Status",
      type: "select",
      placeholder: "Select status",
      options: ["active", "inactive", "draft"],
    }),
});
//Export Zod objects for validations and parsings
export const BannerDto = BannerFields.extend(DetailDto.shape);
// export const BannerListDto = BannerFields.extend(DetailDto)
//     .omit({imageUrl: true, targetUrl: true, description: true});
export const CreateBannerDto = BannerFields.extend(CreateDto.shape);
export const UpdateBannerDto = BannerFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type BannerDto = z.infer<typeof BannerDto>;
export type BannerListDto = z.infer<typeof BannerDto>;
export type CreateBannerDto = z.infer<typeof CreateBannerDto>;
export type UpdateBannerDto = z.infer<typeof UpdateBannerDto>;
