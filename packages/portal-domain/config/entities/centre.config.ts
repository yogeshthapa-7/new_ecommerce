import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CentreDto,
  CreateCentreDto,
  DefaultCentre,
  ListCentreDto,
  UpdateCentreDto,
} from "../../models/centre";

// Centre table columns
export const centreColumns: ExtendedColumnDef<ListCentreDto>[] = [
  {
    id: "centreCode",
    accessorKey: "centreCode",
    title: "Centre Code",
    placeholder: "Search Centre Code",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/centre/",
  },
  {
    id: "centreName",
    accessorKey: "centreName",
    title: "Centre Name",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "order",
    accessorKey: "order",
    title: "Order",
    type: "number",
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

// Centre entity configurations
export const centreConfig = {
  admin: {
    entityName: "centre",
    apiName: "Centre",
    meta: {
      title: "Centres",
      titleSecondary: "Centre",
      subtitle: "Manage centres and their configurations",
    },
    schemas: {
      list: CentreDto,
      create: CreateCentreDto,
      update: UpdateCentreDto,
      detail: CentreDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: centreColumns,
      searchPlaceholder: "Search centres...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultCentre,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate required fields
        if (!data.centreCode) {
          throw new Error("Centre Code is required");
        }
        if (!data.centreName) {
          throw new Error("Centre Name is required");
        }
        // Ensure order is a valid number
        if (data.order < 0) {
          throw new Error("Order must be a positive number");
        }
        return data;
      },
    },
  } as EntityConfig<ListCentreDto>,
};
