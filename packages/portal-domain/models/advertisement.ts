import z from "zod";

import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
export const AdvertisementFields = z.object({
  vendorId: z.coerce.number().nullish().meta({
    label: "Vendor ID",
    type: "number",
  }),
  title: z.string().min(1).max(200).meta({
    label: "Title",
    placeholder: "Enter advertisement title",
    required: true,
  }),
  description: z.string().optional().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter description",
  }),
  imageUrl: z.url().min(1).max(500).meta({
    label: "Image URL",
    type: "image",
    placeholder: "Enter image URL",
    required: true,
  }),
  targetUrl: z.url().max(500).optional().meta({
    label: "Target URL",
    type: "url",
    placeholder: "Enter target URL",
  }),
  placement: z
    .string()
    .max(100)
    .optional()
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
    .optional()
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

export const DefaultAdvertisement: AdvertisementDto = {
  title: "",
  imageUrl: "",
  description: "",
  targetUrl: "",
  placement: "",
  status: "",
  ...DefaultMetadata,
};
