import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import { ReviewDto } from "../../models/review";

// Review table columns
export const reviewColumns: ExtendedColumnDef<ReviewDto>[] = [
  {
    id: "title",
    accessorKey: "title",
    title: "Review Title",
    placeholder: "Search Review",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/review/",
  },
  {
    id: "productId",
    accessorKey: "productId",
    title: "Product",
    type: "foreignKey",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "customerId",
    accessorKey: "customerId",
    title: "Customer",
    type: "foreignKey",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "rating",
    accessorKey: "rating",
    title: "Rating",
    type: "number",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "isVerifiedPurchase",
    accessorKey: "isVerifiedPurchase",
    title: "Verified Purchase",
    type: "boolean",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
];

// Note: Review model needs proper Zod schemas to be implemented
// This is a basic configuration using the interface type
export const reviewConfig = {
  admin: {
    entityName: "Review",
    apiName: "review",
    meta: {
      title: "Product Reviews",
      titleSecondary: "Review",
      subtitle: "Manage customer product reviews and ratings",
    },
    schemas: {
      list: {} as AnyType, // TODO: Replace with proper Zod schema
      create: {} as AnyType, // TODO: Replace with proper Zod schema
      update: {} as AnyType, // TODO: Replace with proper Zod schema
      detail: {} as AnyType, // TODO: Replace with proper Zod schema
    },
    permissions: {
      create: false, // Reviews are created by customers
      read: true,
      update: true, // Admin can moderate reviews
      delete: true,
    },
    tableConfig: {
      columns: reviewColumns,
      searchPlaceholder: "Search reviews...",
    },
    formConfig: {
      excludeFields: ["customerId", "orderId"],
      layout: "grid-2-col" as const,
      defaultValues: {},
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate rating range
        if (data.rating && (data.rating < 1 || data.rating > 5)) {
          throw new Error("Rating must be between 1 and 5");
        }
        return data;
      },
    },
  } as AnyType, // TODO: Replace with proper EntityConfig types when Zod schemas are available

  vendor: {
    entityName: "Review",
    apiName: "review",
    meta: {
      title: "Product Reviews",
      titleSecondary: "Review",
      subtitle: "View reviews for your products",
    },
    schemas: {
      list: {} as AnyType, // TODO: Replace with proper Zod schema
      create: {} as AnyType, // TODO: Replace with proper Zod schema
      update: {} as AnyType, // TODO: Replace with proper Zod schema
      detail: {} as AnyType, // TODO: Replace with proper Zod schema
    },
    permissions: {
      create: false,
      read: true,
      update: false, // Vendors can't edit reviews
      delete: false,
    },
    tableConfig: {
      columns: reviewColumns.filter((col) => col.id !== "actions"),
      searchPlaceholder: "Search your product reviews...",
    },
    formConfig: {
      excludeFields: ["customerId", "orderId", "isVerifiedPurchase"],
      layout: "grid-2-col" as const,
    },
  } as AnyType, // TODO: Replace with proper EntityConfig types when Zod schemas are available
};
