import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateDistrictDto,
  DefaultDistrict,
  DistrictDto,
  ListDistrictDto,
  UpdateDistrictDto,
} from "../../models/district";

// District table columns
export const districtColumns: ExtendedColumnDef<ListDistrictDto>[] = [
  {
    id: "districtName",
    accessorKey: "districtName",
    title: "District Name",
    placeholder: "Search Districts",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/district/",
  },
  {
    id: "districtCode",
    accessorKey: "districtCode",
    title: "District Code",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "provinceId",
    accessorKey: "provinceId",
    title: "Province",
    type: "foreignKey",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "recordStatus",

    accessorKey: "recordStatus",
    title: "Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// District entity configurations
export const districtConfig = {
  admin: {
    entityName: "district",
    apiName: "District",
    meta: {
      title: "Districts",
      titleSecondary: "District",
      subtitle: "Manage districts within provinces",
    },
    schemas: {
      list: DistrictDto,
      create: CreateDistrictDto,
      update: UpdateDistrictDto,
      detail: DistrictDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: districtColumns,
      searchPlaceholder: "Search districts...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultDistrict,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate district code if not provided
        if (!data.districtCode && data.districtName) {
          data.districtCode = data.districtName
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "")
            .substring(0, 5);
        }
        return data;
      },
    },
  } as EntityConfig<ListDistrictDto>,
};
