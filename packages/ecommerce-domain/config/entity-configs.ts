import { advertisementConfig } from "./entities/advertisement.config";
import { bannerConfig } from "./entities/banner.config";
import { categoryConfig } from "./entities/category.config";
import { productConfig } from "./entities/product.config";
import { productTagConfig } from "./entities/product-tag.config";
import { reviewConfig } from "./entities/review.config";
import { vendorConfig } from "./entities/vendor.config";

// Entity configurations by role
export const ENTITY_CONFIGS = {
  advertisement: advertisementConfig,
  banner: bannerConfig,
  category: categoryConfig,
  product: productConfig,
  "product-tag": productTagConfig,
  review: reviewConfig,
  vendor: vendorConfig,
};

// Helper function to get config by entity and role
export function getEntityConfig(
  entityName: keyof typeof ENTITY_CONFIGS,
  role: keyof (typeof ENTITY_CONFIGS)[typeof entityName]
) {
  return ENTITY_CONFIGS[entityName][role];
}

// Re-export individual configs for direct access
export { advertisementConfig } from "./entities/advertisement.config";
export { bannerConfig } from "./entities/banner.config";
export { categoryConfig } from "./entities/category.config";
export { productConfig } from "./entities/product.config";
export { productTagConfig } from "./entities/product-tag.config";
export { reviewConfig } from "./entities/review.config";
export { vendorConfig } from "./entities/vendor.config";

// Re-export column definitions for direct access
export { advertisementColumns } from "./entities/advertisement.config";
export { bannerColumns } from "./entities/banner.config";
export { categoryColumns } from "./entities/category.config";
export { productColumns } from "./entities/product.config";
export { productTagColumns } from "./entities/product-tag.config";
export { reviewColumns } from "./entities/review.config";
export { vendorColumns } from "./entities/vendor.config";
