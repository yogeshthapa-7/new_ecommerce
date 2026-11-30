import { RecordStatusOptions } from "@lapsi/shared/types/record-status-options";
import z from "zod/v4";

export const DetailDto = z.object({
  id: z.number().int().default(0),
  createdAt: z.coerce
    .date()
    .default(new Date())
    .meta({ label: "Created At", type: "datetime" }),
  updatedAt: z.coerce
    .date()
    .default(new Date())
    .meta({ label: "Last Updated", type: "datetime" }),
  createdBy: z
    .string()
    .nullable()
    .default("Default User")
    .meta({ label: "Created By" }),
  updatedBy: z
    .string()
    .nullable()
    .default("Default User")
    .meta({ label: "Last Modified By" }),
  updateKey: z.string().default(""),
  recordStatus: z.nativeEnum(RecordStatusOptions),
});

export const ListDto = z.object({
  id: z.number().int().default(0),
  updatedAt: z.coerce
    .date()
    .meta({ label: "Last Updated", type: "datetime" })
    .default(new Date()),
  updateKey: z.string(),
  recordStatus: z.nativeEnum(RecordStatusOptions),
});

export type ListDto = z.infer<typeof ListDto>;
export type DetailDto = z.infer<typeof DetailDto>;
export const CreateDto = z.object({});

export type CreateDto = z.infer<typeof DetailDto>;
export const UpdateDto = z.object({
  id: z.number().int(),
  updateKey: z.string(),
});

export type UpdateDto = z.infer<typeof DetailDto>;

export const DefaultMetadata: DetailDto = {
  id: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
  createdBy: null,
  updatedBy: null,
  updateKey: "",
  recordStatus: RecordStatusOptions.Draft,
};
