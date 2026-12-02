import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  BannerDto,
  BannerListDto,
  CreateBannerDto,
  DefaultBanner,
  UpdateBannerDto,
} from "../../models/banner";

// Banner table columns
export const bannerColumns: ExtendedColumnDef<BannerListDto>[] = [
  {
    id: "title",
    accessorKey: "title",
    title: "Title",
    placeholder: "Search Banner",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/banner/",
  },
  {
    id: "placement",
    accessorKey: "placement",
    title: "Placement",
    type: "text",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "displayOrder",
    accessorKey: "displayOrder",
    title: "Display Order",
    type: "number",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "startDate",
    accessorKey: "startDate",
    title: "Start Date",
    type: "date",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "endDate",
    accessorKey: "endDate",
    title: "End Date",
    type: "date",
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

// Banner entity configurations
export const bannerConfig = {
  admin: {
    entityName: "banner",
    apiName: "Banner",
    meta: {
      title: "Banners",
      titleSecondary: "Banner",
      subtitle: "Manage promotional banners displayed across the site",
    },
    schemas: {
      list: BannerDto,
      create: CreateBannerDto,
      update: UpdateBannerDto,
      detail: BannerDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: bannerColumns,
      searchPlaceholder: "Search banners...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultBanner,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Ensure display order is positive
        if (data.displayOrder && data.displayOrder < 1) {
          data.displayOrder = 1;
        }
        return data;
      },
    },
  } as EntityConfig<BannerListDto>,

  vendor: {
    entityName: "banner",
    apiName: "Banner",
    schemas: {
      list: BannerDto,
      create: CreateBannerDto,
      update: UpdateBannerDto,
      detail: BannerDto,
    },
    permissions: {
      create: false, // Vendors can't create banners
      read: true,
      update: false,
      delete: false,
    },
    tableConfig: {
      columns: bannerColumns.filter(
        (col) => !["actions", "displayOrder"].includes(col.id!)
      ), // Limited columns
      searchPlaceholder: "Search banners...",
    },
    formConfig: {
      excludeFields: ["displayOrder", "status"],
      layout: "grid-2-col" as const,
    },
  } as EntityConfig<BannerListDto>,
};
