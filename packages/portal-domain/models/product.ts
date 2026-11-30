import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const ProductFields = z.object({
  vendorId: z.coerce
    .number()
    .nullish()
    .meta({
      type: "foreignKey",
      table: "vendor",
      label: "Vendor",
      endpoint: "vendor",
      searchKey: "businessName",
      displayKey: "businessName",
      valueKey: "id",
    })
    .default(0),
  categoryId: z.coerce
    .number()
    .nullish()
    .meta({
      type: "foreignKey",
      table: "category",
      label: "Category",
      endpoint: "category",
      searchKey: "name",
      displayKey: "name",
      valueKey: "id",
    })
    .default(0),
  name: z.string().min(1).max(300),
  description: z.string().max(2000).optional(),
  sku: z.string().max(100).optional(),
  barcode: z.string().max(100).optional(),
  price: z.number(), //Decimal(18,2)
  salePrice: z.number().optional(), //Decimal(18,2)
  costPrice: z.number().optional(), //Decimal(18,2)
  quantity: z.coerce.number(),
  minOrderQuantity: z.coerce.number().min(1),
  maxOrderQuantity: z.coerce.number().optional(),
  weight: z.number().optional(), //Decimal(18,2),
  dimensionsJson: z.string().optional(),
  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(false),
  isOnSale: z.boolean().default(false),
  status: z.string().max(20).optional(),
  metaTitle: z.string().max(255).optional(),
  metaDescription: z.string().max(500).optional(),
  metaKeywords: z.string().max(255).optional(),
});
//Export Zod objects for validations and parsings
export const ProductDto = ProductFields.extend(DetailDto.shape).extend({
  vendorName: z.string(),
  categoryName: z.string(),
});
export const CreateProductDto = ProductFields.extend(CreateDto.shape);
export const UpdateProductDto = ProductFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type ProductDto = z.infer<typeof ProductDto>;
export type ProductListDto = z.infer<typeof ProductDto>;
export type CreateProductDto = z.infer<typeof CreateProductDto>;
export type UpdateProductDto = z.infer<typeof UpdateProductDto>;

export const DefaultProduct: ProductDto = {
  name: "",
  price: 0,
  quantity: 0,
  minOrderQuantity: 1,
  description: "",
  sku: "",
  barcode: "",
  salePrice: 0,
  costPrice: 0,
  maxOrderQuantity: 0,
  weight: 0,
  dimensionsJson: "",
  isFeatured: false,
  isNew: false,
  isOnSale: false,
  status: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  vendorName: "",
  categoryName: "",
  ...DefaultMetadata,
  vendorId: null,
  categoryId: null,
};
