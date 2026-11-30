import {
  CreateProductDto,
  ProductDto,
  ProductListDto,
  UpdateProductDto,
} from "@lapsi/ecommerce-domain/models/product";
import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";

// Product table columns
export const productColumns: ExtendedColumnDef<ProductListDto>[] = [
  {
    id: "name",
    accessorKey: "name",
    title: "Product Name",
    placeholder: "Search Product",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/product/",
  },
  {
    id: "categoryName",
    accessorKey: "categoryName",
    title: "Category",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "vendorName",
    accessorKey: "vendorName",
    title: "Vendor",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "sku",
    accessorKey: "sku",
    title: "SKU",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "price",
    accessorKey: "price",
    title: "Price",
    type: "number",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "quantity",
    accessorKey: "quantity",
    title: "Stock",
    type: "number",
    enableColumnFilter: false,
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
    id: "isOnSale",
    accessorKey: "isOnSale",
    title: "On Sale",
    type: "boolean",
    enableColumnFilter: true,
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

// Product entity configurations
export const productConfig = {
  admin: {
    entityName: "Product",
    apiName: "product",
    meta: {
      title: "Products",
      titleSecondary: "Product",
      subtitle: "Manage all products across vendors",
    },
    schemas: {
      list: ProductDto,
      create: CreateProductDto,
      update: UpdateProductDto,
      detail: ProductDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: productColumns,
      searchPlaceholder: "Search products...",
    },
    formConfig: {
      excludeFields: [],
      layout: "grid-2-col" as const,
      defaultValues: {
        status: "draft",
        isFeatured: false,
        isNew: false,
        isOnSale: false,
        minOrderQuantity: 1,
        maxOrderQuantity: 100,
      },
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate price logic
        if (data.salePrice && data.salePrice >= data.price) {
          throw new Error("Sale price must be less than regular price");
        }
        // Validate order quantities
        if (
          data.maxOrderQuantity &&
          data.minOrderQuantity &&
          data.maxOrderQuantity < data.minOrderQuantity
        ) {
          throw new Error(
            "Maximum order quantity must be greater than minimum order quantity"
          );
        }
        data.productImages = (data.productImages || []).map((guid: string) => {
          return { fileGuid: guid };
        });

        return data;
      },
    },
  } as EntityConfig<ProductListDto>,

  vendor: {
    entityName: "Product",
    apiName: "product",
    meta: {
      title: "Products",
      titleSecondary: "Product",
      subtitle: "Manage your product catalog",
    },
    schemas: {
      list: ProductDto,
      create: CreateProductDto,
      update: UpdateProductDto,
      detail: ProductDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: productColumns.filter((col) => col.id !== "vendorName"), // Vendors don't see vendor column
      searchPlaceholder: "Search your products...",
    },
    formConfig: {
      excludeFields: ["vendorId"], // Auto-filled with current vendor
      layout: "grid-2-col" as const,
      defaultValues: {
        status: "draft",
        isFeatured: false,
        isNew: true,
        isOnSale: false,
        minOrderQuantity: 1,
        maxOrderQuantity: 100,
      },
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate price logic
        if (data.salePrice && data.salePrice >= data.price) {
          throw new Error("Sale price must be less than regular price");
        }
        // Validate order quantities
        if (
          data.maxOrderQuantity &&
          data.minOrderQuantity &&
          data.maxOrderQuantity < data.minOrderQuantity
        ) {
          throw new Error(
            "Maximum order quantity must be greater than minimum order quantity"
          );
        }
        // Ensure required fields for vendors
        if (!data.name || !data.price || !data.quantity) {
          throw new Error("Name, price, and quantity are required");
        }
        return data;
      },
    },
  } as EntityConfig<ProductListDto>,
};
