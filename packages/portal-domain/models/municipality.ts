import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const MunicipalityFields = z.object({
  municipalityName: z.string().min(1).max(100).meta({ label: "Municipality Name" }),
  municipalityCode: z.string().min(1).max(10).meta({ label: "Municipality Code" }),
  districtId: z.coerce
    .number()
    .int()
    .nullish()
    .meta({ 
      type: "foreignKey", 
      table: "District", 
      label: "District",
      endpoint: "district",
      searchKey: "districtName",
      displayKey: "districtName",
      valueKey: "id"
    }),
});

//Export Zod objects for validations and parsings
export const MunicipalityDto = MunicipalityFields.extend(DetailDto.shape);

export const CreateMunicipalityDto = MunicipalityFields.extend(CreateDto.shape);
export const UpdateMunicipalityDto = MunicipalityFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type MunicipalityDto = z.infer<typeof MunicipalityDto>;
export type ListMunicipalityDto = z.infer<typeof MunicipalityDto>;
export type CreateMunicipalityDto = z.infer<typeof CreateMunicipalityDto>;
export type UpdateMunicipalityDto = z.infer<typeof UpdateMunicipalityDto>;

export const DefaultMunicipality: MunicipalityDto = {
  municipalityName: "",
  municipalityCode: "",
  ...DefaultMetadata,
};