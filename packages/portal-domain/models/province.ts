import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const ProvinceFields = z.object({
  provinceName: z.string().min(1).max(100).meta({ label: "Province Name" }),
  provinceCode: z.string().min(1).max(10).meta({ label: "Province Code" }),
  orderKey: z.coerce.number().int().nullish().meta({ label: "Order Key" }),
});

//Export Zod objects for validations and parsings
export const ProvinceDto = ProvinceFields.extend(DetailDto.shape);

export const CreateProvinceDto = ProvinceFields.extend(CreateDto.shape);
export const UpdateProvinceDto = ProvinceFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type ProvinceDto = z.infer<typeof ProvinceDto>;
export type ListProvinceDto = z.infer<typeof ProvinceDto>;
export type CreateProvinceDto = z.infer<typeof CreateProvinceDto>;
export type UpdateProvinceDto = z.infer<typeof UpdateProvinceDto>;

export const DefaultProvince: ProvinceDto = {
  provinceName: "",
  provinceCode: "",
  orderKey: 0,
  ...DefaultMetadata,
};