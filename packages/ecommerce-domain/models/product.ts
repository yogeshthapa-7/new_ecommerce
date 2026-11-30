import {
  CreateDto,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const ProductFields = z.object({
  vendorId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Vendor",
    label: "Vendor",
    endpoint: "vendor",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  categoryId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Category",
    label: "Category",
    endpoint: "category",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
    required: true,
  }),
  name: z.string().min(1).max(300).meta({
    label: "Product Name",
    placeholder: "Enter product name",
    required: true,
  }),
  description: z.string().max(2000).nullish().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter product description",
  }),
  sku: z.string().max(100).nullish().meta({
    label: "SKU",
    placeholder: "Enter SKU code",
  }),
  barcode: z.string().max(100).nullish().meta({
    label: "Barcode",
    placeholder: "Enter barcode",
  }),
  price: z.coerce.number().min(0).meta({
    label: "Price",
    type: "number",
    placeholder: "Enter price",
    required: true,
  }), //Decimal(18,2)
  salePrice: z.coerce.number().min(0).nullish().meta({
    label: "Sale Price",
    type: "number",
    placeholder: "Enter sale price",
  }), //Decimal(18,2)
  costPrice: z.coerce.number().min(0).nullish().meta({
    label: "Cost Price",
    type: "number",
    placeholder: "Enter cost price",
  }), //Decimal(18,2)
  quantity: z.coerce.number().int().min(0).meta({
    label: "Quantity",
    type: "number",
    placeholder: "Enter available quantity",
    required: true,
  }),
  minOrderQuantity: z.coerce.number().int().min(1).default(1).meta({
    label: "Minimum Order Quantity",
    type: "number",
    placeholder: "Enter minimum order quantity",
  }),
  maxOrderQuantity: z.coerce.number().int().nullish().meta({
    label: "Maximum Order Quantity",
    type: "number",
    placeholder: "Enter maximum order quantity",
  }),
  weight: z.coerce.number().min(0).nullish().meta({
    label: "Weight (kg)",
    type: "number",
    placeholder: "Enter weight in kg",
  }), //Decimal(18,2)
  dimensionsJson: z.string().nullish().meta({
    label: "Dimensions (JSON)",
    type: "textarea",
    placeholder:
      'Enter dimensions as JSON (e.g., {"length": 10, "width": 5, "height": 3})',
  }),
  isFeatured: z.boolean().default(false).meta({
    label: "Featured Product",
    type: "checkbox",
  }),
  isNew: z.boolean().default(false).meta({
    label: "New Product",
    type: "checkbox",
  }),
  isOnSale: z.boolean().default(false).meta({
    label: "On Sale",
    type: "checkbox",
  }),
  status: z
    .string()
    .max(20)
    .nullish()
    .meta({
      label: "Status",
      type: "select",
      placeholder: "Select status",
      options: ["active", "inactive", "draft", "out_of_stock"],
    }),
  metaTitle: z.string().max(255).nullish().meta({
    label: "Meta Title",
    placeholder: "Enter meta title for SEO",
  }),
  metaDescription: z.string().max(500).nullish().meta({
    label: "Meta Description",
    type: "textarea",
    placeholder: "Enter meta description for SEO",
  }),
  metaKeywords: z.string().max(255).nullish().meta({
    label: "Meta Keywords",
    placeholder: "Enter meta keywords (comma-separated)",
  }),
  productImages: z
    .array(
      z.object({
        fileGuid: z.string(),
        fileName: z.string(),
        fileSize: z.number(),
        fileType: z.string(),
      })
    )
    .max(10)
    .nullish()
    .meta({
      type: "file",
      maxFiles: 5,
      allowedExtensions: ".jpg,.jpeg,.png,.pdf,.doc,.docx",
      label: "Product Images",
      placeholder: "Upload product images",
    }),
});
//Export Zod objects for validations and parsings
export const ProductDto = ProductFields.extend(DetailDto.shape).extend({
  id: z.number(),
  vendorName: z.string(),
  categoryName: z.string(),
  productImage: z.string().nullish().meta({
    type: "file",
    maxFiles: 1,
    allowedExtensions: ".jpg,.jpeg,.png,.pdf,.doc,.docx",
    label: "Product Image",
    placeholder: "Upload product image",
  }),
});
export const CreateProductDto = ProductFields.extend(CreateDto.shape);
export const UpdateProductDto = ProductFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type ProductDto = z.infer<typeof ProductDto>;
export type ProductListDto = z.infer<typeof ProductDto>;
export type CreateProductDto = z.infer<typeof CreateProductDto>;
export type UpdateProductDto = z.infer<typeof UpdateProductDto>;
