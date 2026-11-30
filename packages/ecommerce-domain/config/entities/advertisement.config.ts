import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  AdvertisementDto,
  AdvertisementListDto,
  CreateAdvertisementDto,
  UpdateAdvertisementDto,
} from "../../models/advertisement";

// Advertisement table columns
export const advertisementColumns: ExtendedColumnDef<AdvertisementListDto>[] = [
  {
    id: "title",
    accessorKey: "title",
    title: "Title",
    placeholder: "Search Advertisement",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/advertisement/",
  },
  {
    id: "placement",
    accessorKey: "placement",
    title: "Placement",
    type: "text",
    enableColumnFilter: true,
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
    id: "status",
    accessorKey: "status",
    title: "Status",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "recordStatus",
    accessorKey: "recordStatus",
    title: "Record Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// Advertisement entity configurations
export const advertisementConfig = {
  admin: {
    entityName: "Advertisement",
    apiName: "advertisement",
    meta: {
      title: "Advertisements",
      titleSecondary: "Advertisement",
      subtitle: "Manage advertisements displayed on the eCommerce platform",
    },
    schemas: {
      list: AdvertisementDto,
      create: CreateAdvertisementDto,
      update: UpdateAdvertisementDto,
      detail: AdvertisementDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: advertisementColumns,
      searchPlaceholder: "Search advertisements...",
    },
    formConfig: {
      excludeFields: [],
      layout: "grid-2-col" as const,
      defaultValues: {
        status: "draft",
        placement: "header",
      },
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Custom validation for admin
        if (data.endDate && data.startDate && data.endDate < data.startDate) {
          throw new Error("End date must be after start date");
        }
        return data;
      },
    },
  } as EntityConfig<AdvertisementListDto>,

  vendor: {
    entityName: "Advertisement",
    apiName: "advertisement",
    meta: {
      title: "Advertisements",
      titleSecondary: "Advertisement",
      subtitle: "View advertisements for your business",
    },
    schemas: {
      list: AdvertisementDto,
      create: CreateAdvertisementDto,
      update: UpdateAdvertisementDto,
      detail: AdvertisementDto,
    },
    permissions: {
      create: false, // Vendors can't create ads
      read: true,
      update: false,
      delete: false,
    },
    tableConfig: {
      columns: advertisementColumns.filter(
        (col) => !["actions"].includes(col.id!)
      ), // Limited columns for vendors
      searchPlaceholder: "Search your advertisements...",
    },
    formConfig: {
      excludeFields: ["vendorId", "status"], // Vendors can't set these
      layout: "grid-2-col" as const,
    },
  } as EntityConfig<AdvertisementListDto>,
};
