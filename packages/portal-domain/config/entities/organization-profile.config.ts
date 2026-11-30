import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateOrganizationProfileDto,
  DefaultOrganizationProfile,
  ListOrganizationProfileDto,
  OrganizationProfileDto,
  UpdateOrganizationProfileDto,
} from "../../models/organization-profile";

// OrganizationProfile table columns
export const organizationProfileColumns: ExtendedColumnDef<ListOrganizationProfileDto>[] =
  [
    {
      id: "organizationName",
      accessorKey: "organizationName",
      title: "Organization Name",
      placeholder: "Search Organizations",
      type: "text",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
      linkUrl: "/organization-profile/",
    },
    {
      id: "organizationNameLocalized",
      accessorKey: "organizationNameLocalized",
      title: "Localized Name",
      type: "text",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "establishedYear",
      accessorKey: "establishedYear",
      title: "Established Year",
      type: "number",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "slug",
      accessorKey: "slug",
      title: "Slug",
      type: "text",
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

// OrganizationProfile entity configurations
export const organizationProfileConfig = {
  admin: {
    entityName: "organization-profile",
    apiName: "organization-profile",
    meta: {
      title: "Organization Profiles",
      titleSecondary: "Organization Profile",
      subtitle: "Manage organizational information and profiles",
    },
    schemas: {
      list: OrganizationProfileDto,
      create: CreateOrganizationProfileDto,
      update: UpdateOrganizationProfileDto,
      detail: OrganizationProfileDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: organizationProfileColumns,
      searchPlaceholder: "Search organization profiles...",
    },
    formConfig: {
      layout: "grid-1-col" as const,
      defaultValues: DefaultOrganizationProfile,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate slug from organization name if not provided
        if (!data.slug && data.organizationName) {
          data.slug = data.organizationName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        }
        // Validate established year
        if (data.establishedYear) {
          const currentYear = new Date().getFullYear();
          if (
            data.establishedYear < 1800 ||
            data.establishedYear > currentYear
          ) {
            throw new Error(
              `Established year must be between 1800 and ${currentYear}`
            );
          }
        }
        return data;
      },
    },
  } as EntityConfig<ListOrganizationProfileDto>,
};
