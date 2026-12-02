import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateNewsDto,
  DefaultNews,
  ListNewsDto,
  NewsDto,
  UpdateNewsDto,
} from "../../models/news";
import { NewsUpdatedAtCell } from "./news-updated-at-cell";

// News table columns
export const newsColumns: ExtendedColumnDef<ListNewsDto>[] = [
  {
    id: "title",
    accessorKey: "title",
    title: "Title",
    placeholder: "Search News Articles",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/news/",
  },
  {
    id: "authorName",
    accessorKey: "authorName",
    title: "Author",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "newsCategoryId",
    accessorKey: "newsCategoryId",
    title: "Category",
    type: "foreignKey",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "isBreaking",
    accessorKey: "isBreaking",
    title: "Breaking",
    type: "boolean",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "isFeatured",
    accessorKey: "isFeatured",
    title: "Featured",
    type: "boolean",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "updatedAt",
    accessorKey: "updatedAt",
    title: "Published At",
    type: "date",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
    cell: NewsUpdatedAtCell,
  },
  {
    id: "recordStatus",
    accessorKey: "recordStatus",
    title: "Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// News entity configurations
export const newsConfig = {
  admin: {
    entityName: "news",
    apiName: "News",
    meta: {
      title: "News Articles",
      titleSecondary: "News Article",
      subtitle: "Manage news articles and content publication",
    },
    schemas: {
      list: NewsDto,
      create: CreateNewsDto,
      update: UpdateNewsDto,
      detail: NewsDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: newsColumns,
      searchPlaceholder: "Search news articles...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultNews,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Generate slug from title if not provided
        if (!data.slug && data.title) {
          data.slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        }
        // Validate required fields
        if (!data.title) {
          throw new Error("Title is required");
        }
        if (!data.content) {
          throw new Error("Content is required");
        }
        return data;
      },
    },
  } as EntityConfig<ListNewsDto>,
};
