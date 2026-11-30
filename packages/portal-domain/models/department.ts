import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const DepartmentFields = z.object({
  departmentName: z.string().min(1).max(200).meta({ label: "Department Name" }),
  departmentNameLocalized: z.string().optional().meta({ label: "Department Name (Localized)" }),
  departmentCode: z.string().min(1).max(50).meta({ label: "Department Code" }),
  parentDepartmentId: z.coerce
    .number()
    .int()
    .nullish()
    .meta({ 
      type: "foreignKey", 
      table: "Department", 
      label: "Parent Department",
      endpoint: "department",
      searchKey: "departmentName",
      displayKey: "departmentName",
      valueKey: "id"
    }),
  description: z.string().optional().meta({ label: "Description" }),
  descriptionLocalized: z.string().optional().meta({ label: "Description (Localized)" }),
  headPositionTitle: z.string().optional().meta({ label: "Head Position Title" }),
  headPositionTitleLocalized: z.string().optional().meta({ label: "Head Position Title (Localized)" }),
  contactEmail: z.string().email().optional().meta({ label: "Contact Email", type: "email" }),
  contactPhone: z.string().optional().meta({ label: "Contact Phone", type: "phone" }),
  responsibilities: z.string().optional().meta({ label: "Responsibilities" }),
  responsibilitiesLocalized: z.string().optional().meta({ label: "Responsibilities (Localized)" }),
});

//Export Zod objects for validations and parsings
export const DepartmentDto = DepartmentFields.extend(DetailDto.shape);

export const CreateDepartmentDto = DepartmentFields.extend(CreateDto.shape);
export const UpdateDepartmentDto = DepartmentFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type DepartmentDto = z.infer<typeof DepartmentDto>;
export type ListDepartmentDto = z.infer<typeof DepartmentDto>;
export type CreateDepartmentDto = z.infer<typeof CreateDepartmentDto>;
export type UpdateDepartmentDto = z.infer<typeof UpdateDepartmentDto>;

export const DefaultDepartment: DepartmentDto = {
  departmentName: "",
  departmentCode: "",
  departmentNameLocalized: "",
  description: "",
  descriptionLocalized: "",
  headPositionTitle: "",
  headPositionTitleLocalized: "",
  contactEmail: "",
  contactPhone: "",
  responsibilities: "",
  responsibilitiesLocalized: "",
  ...DefaultMetadata,
};