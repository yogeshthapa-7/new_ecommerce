import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateProductTagDto,
  ProductTagDto,
  ProductTagListDto,
  UpdateProductTagDto,
} from "../../models/product-tag";

// Product Tag table columns
export const productTagColumns: ExtendedColumnDef<ProductTagListDto>[] = [
  {
    id: "name",
    accessorKey: "name",
    title: "Tag Name",
    placeholder: "Search Product Tag",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/product-tag/",
  },
  {
    id: "recordStatus",
    accessorKey: "recordStatus",
    title: "Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// Product Tag entity configurations
export const productTagConfig = {
  admin: {
    entityName: "Product Tag",
    apiName: "product-tag",
    meta: {
      title: "Product Tags",
      titleSecondary: "Product Tag",
      subtitle: "Manage product tags for better categorization",
    },
    schemas: {
      list: ProductTagDto,
      create: CreateProductTagDto,
      update: UpdateProductTagDto,
      detail: ProductTagDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: productTagColumns,
      searchPlaceholder: "Search product tags...",
    },
    formConfig: {
      excludeFields: [],
      layout: "grid-1-col" as const,
      defaultValues: {},
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Normalize tag name (lowercase, trim)
        if (data.name) {
          data.name = data.name.trim().toLowerCase();
        }
        return data;
      },
    },
  } as EntityConfig<ProductTagListDto>,

  vendor: {
    entityName: "Product Tag",
    apiName: "product-tag",
    meta: {
      title: "Product Tags",
      titleSecondary: "Product Tag",
      subtitle: "View available product tags",
    },
    schemas: {
      list: ProductTagDto,
      create: CreateProductTagDto,
      update: UpdateProductTagDto,
      detail: ProductTagDto,
    },
    permissions: {
      create: false, // Vendors can't create tags
      read: true,
      update: false,
      delete: false,
    },
    tableConfig: {
      columns: productTagColumns.filter((col) => col.id !== "actions"),
      searchPlaceholder: "Search product tags...",
    },
    formConfig: {
      excludeFields: [],
      layout: "grid-1-col" as const,
    },
  } as EntityConfig<ProductTagListDto>,
};
