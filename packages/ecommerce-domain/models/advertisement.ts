import z from "zod";

import {
  CreateDto,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
export const AdvertisementFields = z.object({
  vendorId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Vendor",
    label: "Vendor",
    endpoint: "vendor",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  title: z.string().min(1).max(200).meta({
    label: "Title",
    placeholder: "Enter advertisement title",
    required: true,
  }),
  description: z.string().nullish().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter description",
  }),
  imageUrl: z.string().url().min(1).max(500).meta({
    label: "Image URL",
    type: "image",
    placeholder: "Enter image URL",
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

export const AdvertisementDto = AdvertisementFields.extend(DetailDto.shape);
export const CreateAdvertisementDto = AdvertisementFields.extend(
  CreateDto.shape
);
export const UpdateAdvertisementDto = AdvertisementFields.extend(
  UpdateDto.shape
);

export type AdvertisementDto = z.infer<typeof AdvertisementDto>;
export type AdvertisementListDto = z.infer<typeof AdvertisementDto>;
export type CreateAdvertisementDto = z.infer<typeof CreateAdvertisementDto>;
export type UpdateAdvertisementDto = z.infer<typeof UpdateAdvertisementDto>;
