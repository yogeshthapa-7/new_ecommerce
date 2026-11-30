import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const DistrictFields = z.object({
  districtName: z.string().min(1).max(100).meta({ label: "District Name" }),
  districtCode: z.string().min(1).max(10).meta({ label: "District Code" }),
  provinceId: z.coerce
    .number()
    .int()
    .nullish()
    .meta({ 
      type: "foreignKey", 
      table: "Province", 
      label: "Province",
      endpoint: "province",
      searchKey: "provinceName",
      displayKey: "provinceName",
      valueKey: "id"
    }),
  status: z.string().optional().meta({ label: "Status" }),
});

//Export Zod objects for validations and parsings
export const DistrictDto = DistrictFields.extend(DetailDto.shape);

export const CreateDistrictDto = DistrictFields.extend(CreateDto.shape);
export const UpdateDistrictDto = DistrictFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type DistrictDto = z.infer<typeof DistrictDto>;
export type ListDistrictDto = z.infer<typeof DistrictDto>;
export type CreateDistrictDto = z.infer<typeof CreateDistrictDto>;
export type UpdateDistrictDto = z.infer<typeof UpdateDistrictDto>;

export const DefaultDistrict: DistrictDto = {
  districtName: "",
  districtCode: "",
  status: "",
  ...DefaultMetadata,
};