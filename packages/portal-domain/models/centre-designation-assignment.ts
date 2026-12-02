import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const CentreDesignationAssignmentFields = z.object({
  centreId: z.coerce.number().int().min(1).meta({
    type: "foreignKey",
    table: "Centre",
    label: "Centre",
    endpoint: "Centre",
    searchKey: "centreName",
    displayKey: "centreName",
    valueKey: "id",
  }),
  departmentId: z.coerce.number().int().min(1).meta({
    type: "foreignKey",
    table: "Department",
    label: "Department",
    endpoint: "Department",
    searchKey: "departmentName",
    displayKey: "departmentName",
    valueKey: "id",
  }),
  memberId: z.coerce.number().int().min(1).meta({
    type: "foreignKey",
    table: "Member",
    label: "Member",
    endpoint: "Member",
    searchKey: "fullName",
    displayKey: "fullName",
    valueKey: "id",
  }),
  designationId: z.coerce.number().int().min(1).meta({
    type: "foreignKey",
    table: "Designation",
    label: "Designation",
    endpoint: "Designation",
    searchKey: "designationName",
    displayKey: "designationName",
    valueKey: "id",
  }),
});

//Export Zod objects for validations and parsings
export const CentreDesignationAssignmentDto =
  CentreDesignationAssignmentFields.extend(DetailDto.shape).extend({
    memberName: z.string(),
    designationName: z.string(),
    centreName: z.string(),
  });

export const CreateCentreDesignationAssignmentDto =
  CentreDesignationAssignmentFields.extend(CreateDto.shape);
export const UpdateCentreDesignationAssignmentDto =
  CentreDesignationAssignmentFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type CentreDesignationAssignmentDto = z.infer<
  typeof CentreDesignationAssignmentDto
>;
export type ListCentreDesignationAssignmentDto = z.infer<
  typeof CentreDesignationAssignmentDto
>;
export type CreateCentreDesignationAssignmentDto = z.infer<
  typeof CreateCentreDesignationAssignmentDto
>;
export type UpdateCentreDesignationAssignmentDto = z.infer<
  typeof UpdateCentreDesignationAssignmentDto
>;

export const DefaultCentreDesignationAssignment: CentreDesignationAssignmentDto =
  {
    centreId: 0,
    departmentId: 0,
    memberId: 0,
    designationId: 0,
    ...DefaultMetadata,
    memberName: "",
    designationName: "",
    centreName: "",
  };
