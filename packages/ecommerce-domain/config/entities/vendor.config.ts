import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateVendorDto,
  UpdateVendorDto,
  VendorDto,
  VendorListDto,
} from "../../models/vendor";

// Vendor table columns
export const vendorColumns: ExtendedColumnDef<VendorListDto>[] = [
  {
    id: "name",
    accessorKey: "name",
    title: "Business Name",
    placeholder: "Search Vendor",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/vendor/",
  },
  {
    id: "type",
    accessorKey: "type",
    title: "Type",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "contactName",
    accessorKey: "contactName",
    title: "Contact Name",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "contactEmail",
    accessorKey: "contactEmail",
    title: "Email",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "contactPhone",
    accessorKey: "contactPhone",
    title: "Phone",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "provinceName",
    accessorKey: "provinceName",
    title: "Province",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "districtName",
    accessorKey: "districtName",
    title: "District",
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

// Vendor entity configurations
export const vendorConfig = {
  admin: {
    entityName: "Vendor",
    apiName: "vendor",
    meta: {
      title: "Vendors",
      titleSecondary: "Vendor",
      subtitle: "Manage vendor accounts and profiles",
    },
    schemas: {
      list: VendorDto,
      create: CreateVendorDto,
      update: UpdateVendorDto,
      detail: VendorDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: vendorColumns,
      searchPlaceholder: "Search vendors...",
    },
    formConfig: {
      excludeFields: ["privacyAccepted", "termsAccepted", "commissionAccepted"],
      layout: "grid-2-col" as const,
      defaultValues: {},
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate required fields
        if (!data.name) {
          throw new Error("Business name is required");
        }
        if (!data.type) {
          throw new Error("Vendor type is required");
        }
        return data;
      },
    },
  } as EntityConfig<VendorListDto>,

  vendor: {
    entityName: "Vendor",
    apiName: "vendor",
    meta: {
      title: "My Profile",
      titleSecondary: "Vendor Profile",
      subtitle: "Manage your business profile",
    },
    schemas: {
      list: VendorDto,
      create: CreateVendorDto,
      update: UpdateVendorDto,
      detail: VendorDto,
    },
    permissions: {
      create: false, // Vendors can't create new vendors
      read: true,
      update: true, // Vendors can update their own profile
      delete: false,
    },
    tableConfig: {
      columns: vendorColumns.filter((col) => col.id !== "actions"),
      searchPlaceholder: "Search...",
    },
    formConfig: {
      excludeFields: [
        "userId",
        "privacyAccepted",
        "termsAccepted",
        "commissionAccepted",
      ],
      layout: "grid-2-col" as const,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate contact information
        if (!data.contactEmail && !data.contactPhone) {
          throw new Error("Either email or phone is required");
        }
        return data;
      },
    },
  } as EntityConfig<VendorListDto>,
};
