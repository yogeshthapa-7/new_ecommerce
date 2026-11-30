import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CentreDesignationAssignmentDto,
  CreateCentreDesignationAssignmentDto,
  DefaultCentreDesignationAssignment,
  ListCentreDesignationAssignmentDto,
  UpdateCentreDesignationAssignmentDto,
} from "../../models/centre-designation-assignment";

// Centre Designation Assignment table columns
export const centreDesignationAssignmentColumns: ExtendedColumnDef<ListCentreDesignationAssignmentDto>[] =
  [
    {
      id: "centreId",
      accessorKey: "centreId",
      title: "Centre",
      type: "foreignKey",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
      linkUrl: "/centre-designation-assignment/",
    },
    {
      id: "departmentId",
      accessorKey: "departmentId",
      title: "Department",
      type: "foreignKey",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "memberId",
      accessorKey: "memberId",
      title: "Member",
      type: "foreignKey",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "designationId",
      accessorKey: "designationId",
      title: "Designation",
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

// Centre Designation Assignment entity configurations
export const centreDesignationAssignmentConfig = {
  admin: {
    entityName: "centre-designation-assignment",
    apiName: "centre-designation-assignment",
    meta: {
      title: "Centre Designation Assignments",
      titleSecondary: "Centre Designation Assignment",
      subtitle: "Manage member designations within centres and departments",
    },
    schemas: {
      list: CentreDesignationAssignmentDto,
      create: CreateCentreDesignationAssignmentDto,
      update: UpdateCentreDesignationAssignmentDto,
      detail: CentreDesignationAssignmentDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: centreDesignationAssignmentColumns,
      searchPlaceholder: "Search assignments...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultCentreDesignationAssignment,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate required fields
        if (!data.centreId || data.centreId <= 0) {
          throw new Error("Centre is required");
        }
        if (!data.departmentId || data.departmentId <= 0) {
          throw new Error("Department is required");
        }
        if (!data.memberId || data.memberId <= 0) {
          throw new Error("Member is required");
        }
        if (!data.designationId || data.designationId <= 0) {
          throw new Error("Designation is required");
        }
        return data;
      },
    },
  } as EntityConfig<ListCentreDesignationAssignmentDto>,
};
