import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CategoryDto,
  CategoryListDto,
  CreateCategoryDto,
  UpdateCategoryDto,
} from "../../models/category";

export const CATEGORY_PLACEHOLDER_IMAGE = "/brokenimg.jpg";

// Category table columns
export const categoryColumns: ExtendedColumnDef<CategoryListDto>[] = [
  {
    id: "name",
    accessorKey: "name",
    title: "Category Name",
    placeholder: "Search Category",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/category/",
  },
  {
    id: "parentCategoryName",
    accessorKey: "parentCategoryName",
    title: "Parent Category",
    type: "foreignKey",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  // {
  //   id: "slug",
  //   accessorKey: "slug",
  //   title: "Slug",
  //   type: "text",
  //   enableColumnFilter: true,
  //   enableSorting: true,
  //   enableHiding: true,
  // },
  // {
  //   id: "displayOrder",
  //   accessorKey: "displayOrder",
  //   title: "Display Order",
  //   type: "number",
  //   enableColumnFilter: false,
  //   enableSorting: true,
  //   enableHiding: true,
  // },
  // {
  //   id: "status",
  //   accessorKey: "status",
  //   title: "Status",
  //   type: "text",
  //   enableColumnFilter: true,
  //   enableSorting: true,
  //   enableHiding: true,
  // },
  {
    id: "recordStatus",
    accessorKey: "recordStatus",
    title: "Record Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// Category entity configurations
export const categoryConfig = {
  admin: {
    entityName: "Category",
    apiName: "category",
    meta: {
      title: "Categories",
      titleSecondary: "Category",
      subtitle: "Manage product categories and hierarchies",
    },
    schemas: {
      list: CategoryDto,
      create: CreateCategoryDto,
      update: UpdateCategoryDto,
      detail: CategoryDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: categoryColumns,
      searchPlaceholder: "Search categories...",
    },
    formConfig: {
      excludeFields: [],
      layout: "grid-2-col" as const,
      defaultValues: {
        status: "active",
        displayOrder: 1,
      },
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Auto-generate slug from name if not provided
        if (!data.slug && data.name) {
          data.slug = data.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        }
        // Ensure display order is positive
        if (data.displayOrder && data.displayOrder < 1) {
          data.displayOrder = 1;
        }
        return data;
      },
    },
  } as EntityConfig<CategoryListDto>,

  vendor: {
    entityName: "Category",
    apiName: "category",
    meta: {
      title: "Categories",
      titleSecondary: "Category",
      subtitle: "View product categories",
    },
    schemas: {
      list: CategoryDto,
      create: CreateCategoryDto,
      update: UpdateCategoryDto,
      detail: CategoryDto,
    },
    permissions: {
      create: false, // Vendors can't create categories
      read: true,
      update: false,
      delete: false,
    },
    tableConfig: {
      columns: categoryColumns.filter(
        (col) => !["actions", "displayOrder"].includes(col.id!)
      ),
      searchPlaceholder: "Search categories...",
    },
    formConfig: {
      excludeFields: ["displayOrder", "status"],
      layout: "grid-2-col" as const,
    },
  } as EntityConfig<CategoryListDto>,
};
