import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateDesignationDto,
  DefaultDesignation,
  DesignationDto,
  ListDesignationDto,
  UpdateDesignationDto,
} from "../../models/designation";

// Designation table columns
export const designationColumns: ExtendedColumnDef<ListDesignationDto>[] = [
  {
    id: "designationCode",
    accessorKey: "designationCode",
    title: "Designation Code",
    placeholder: "Search Designation Code",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/designation/",
  },
  {
    id: "designationName",
    accessorKey: "designationName",
    title: "Designation Name",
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

// Designation entity configurations
export const designationConfig = {
  admin: {
    entityName: "designation",
    apiName: "Designation",
    meta: {
      title: "Designations",
      titleSecondary: "Designation",
      subtitle: "Manage organizational designations and roles",
    },
    schemas: {
      list: DesignationDto,
      create: CreateDesignationDto,
      update: UpdateDesignationDto,
      detail: DesignationDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: designationColumns,
      searchPlaceholder: "Search designations...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultDesignation,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate required fields
        if (!data.designationCode) {
          throw new Error("Designation Code is required");
        }
        if (!data.designationName) {
          throw new Error("Designation Name is required");
        }
        // Ensure order is a valid number
        if (data.order < 0) {
          throw new Error("Order must be a positive number");
        }
        return data;
      },
    },
  } as EntityConfig<ListDesignationDto>,
};
