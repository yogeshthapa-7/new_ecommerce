import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateDepartmentDto,
  DefaultDepartment,
  DepartmentDto,
  ListDepartmentDto,
  UpdateDepartmentDto,
} from "../../models/department";

// Department table columns
export const departmentColumns: ExtendedColumnDef<ListDepartmentDto>[] = [
  {
    id: "departmentName",
    accessorKey: "departmentName",
    title: "Department Name",
    placeholder: "Search Departments",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/department/",
  },
  {
    id: "departmentCode",
    accessorKey: "departmentCode",
    title: "Department Code",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "headPositionTitle",
    accessorKey: "headPositionTitle",
    title: "Head Position",
    type: "text",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "contactEmail",
    accessorKey: "contactEmail",
    title: "Contact Email",
    type: "text",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "contactPhone",
    accessorKey: "contactPhone",
    title: "Contact Phone",
    type: "text",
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

// Department entity configurations
export const departmentConfig = {
  admin: {
    entityName: "department",
    apiName: "Department",
    meta: {
      title: "Departments",
      titleSecondary: "Department",
      subtitle: "Manage organizational departments and structure",
    },
    schemas: {
      list: DepartmentDto,
      create: CreateDepartmentDto,
      update: UpdateDepartmentDto,
      detail: DepartmentDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: departmentColumns,
      searchPlaceholder: "Search departments...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultDepartment,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate department code if not provided
        if (!data.departmentCode && data.departmentName) {
          data.departmentCode = data.departmentName
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "")
            .substring(0, 6);
        }
        return data;
      },
    },
  } as EntityConfig<ListDepartmentDto>,
};
