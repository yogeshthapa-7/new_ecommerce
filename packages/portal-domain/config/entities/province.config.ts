import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateProvinceDto,
  DefaultProvince,
  ListProvinceDto,
  ProvinceDto,
  UpdateProvinceDto,
} from "../../models/province";

// Province table columns
export const provinceColumns: ExtendedColumnDef<ListProvinceDto>[] = [
  {
    id: "provinceName",
    accessorKey: "provinceName",
    title: "Province Name",
    placeholder: "Search Provinces",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/province/",
  },
  {
    id: "provinceCode",
    accessorKey: "provinceCode",
    title: "Province Code",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "orderKey",
    accessorKey: "orderKey",
    title: "Order",
    type: "number",
    enableColumnFilter: false,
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

// Province entity configurations
export const provinceConfig = {
  admin: {
    entityName: "Province",
    apiName: "Province",
    meta: {
      title: "Provinces",
      titleSecondary: "Province",
      subtitle: "Manage provinces and administrative divisions",
    },
    schemas: {
      list: ProvinceDto,
      create: CreateProvinceDto,
      update: UpdateProvinceDto,
      detail: ProvinceDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: provinceColumns,
      searchPlaceholder: "Search provinces...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultProvince,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate province code if not provided
        if (!data.provinceCode && data.provinceName) {
          data.provinceCode = data.provinceName
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "")
            .substring(0, 3);
        }
        return data;
      },
    },
  } as EntityConfig<ListProvinceDto>,
};
