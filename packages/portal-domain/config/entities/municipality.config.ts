import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateMunicipalityDto,
  DefaultMunicipality,
  ListMunicipalityDto,
  MunicipalityDto,
  UpdateMunicipalityDto,
} from "../../models/municipality";

// Municipality table columns
export const municipalityColumns: ExtendedColumnDef<ListMunicipalityDto>[] = [
  {
    id: "municipalityName",
    accessorKey: "municipalityName",
    title: "Municipality Name",
    placeholder: "Search Municipalities",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/municipality/",
  },
  {
    id: "municipalityCode",
    accessorKey: "municipalityCode",
    title: "Municipality Code",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "districtId",
    accessorKey: "districtId",
    title: "District",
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

// Municipality entity configurations
export const municipalityConfig = {
  admin: {
    entityName: "Municipality",
    apiName: "Municipality",
    meta: {
      title: "Municipalities",
      titleSecondary: "Municipality",
      subtitle: "Manage municipalities within districts",
    },
    schemas: {
      list: MunicipalityDto,
      create: CreateMunicipalityDto,
      update: UpdateMunicipalityDto,
      detail: MunicipalityDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: municipalityColumns,
      searchPlaceholder: "Search municipalities...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultMunicipality,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate municipality code if not provided
        if (!data.municipalityCode && data.municipalityName) {
          data.municipalityCode = data.municipalityName
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "")
            .substring(0, 5);
        }
        return data;
      },
    },
  } as EntityConfig<ListMunicipalityDto>,
};
