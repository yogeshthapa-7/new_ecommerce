import {
  CreateNewsCategoryDto,
  DefaultNewsCategory,
  ListNewsCategoryDto,
  NewsCategoryDto,
  UpdateNewsCategoryDto,
} from "@lapsi/portal-domain/models/news-category";
import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";

// News Category table columns
export const newsCategoryColumns: ExtendedColumnDef<ListNewsCategoryDto>[] = [
  {
    id: "name",
    accessorKey: "name",
    title: "Name",
    placeholder: "Search News Categories",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: `/news-category/`,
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
    id: "sortOrder",
    accessorKey: "sortOrder",
    title: "Sort Order",
    type: "number",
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

// News Category entity configurations
export const newsCategoryConfig = {
  admin: {
    entityName: "news-category",
    apiName: "news-category",
    meta: {
      title: "News Categories",
      titleSecondary: "News Category",
      subtitle: "Manage news categories for organizing articles",
    },
    schemas: {
      list: NewsCategoryDto,
      create: CreateNewsCategoryDto,
      update: UpdateNewsCategoryDto,
      detail: NewsCategoryDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: newsCategoryColumns,
      searchPlaceholder: "Search news categories...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultNewsCategory,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate slug from name if not provided
        if (!data.slug && data.name) {
          data.slug = data.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        }
        // Ensure sort order is positive
        if (data.sortOrder && data.sortOrder < 1) {
          data.sortOrder = 1;
        }
        return data;
      },
    },
  } as EntityConfig<ListNewsCategoryDto>,
};
