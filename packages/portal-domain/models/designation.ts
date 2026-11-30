import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const DesignationFields = z.object({
  designationCode: z.string().min(1).max(50).meta({ label: "Designation Code" }),
  designationName: z.string().min(1).max(300).meta({ label: "Designation Name" }),
  order: z.coerce.number().int().min(0).meta({ label: "Order" }),
});

//Export Zod objects for validations and parsings
export const DesignationDto = DesignationFields.extend(DetailDto.shape);

export const CreateDesignationDto = DesignationFields.extend(CreateDto.shape);
export const UpdateDesignationDto = DesignationFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type DesignationDto = z.infer<typeof DesignationDto>;
export type ListDesignationDto = z.infer<typeof DesignationDto>;
export type CreateDesignationDto = z.infer<typeof CreateDesignationDto>;
export type UpdateDesignationDto = z.infer<typeof UpdateDesignationDto>;

export const DefaultDesignation: DesignationDto = {
  designationCode: "",
  designationName: "",
  order: 0,
  ...DefaultMetadata,
};
