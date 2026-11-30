import { advertisementConfig } from "./entities/advertisement.config";
import { bannerConfig } from "./entities/banner.config";
import { centreDesignationAssignmentConfig } from "./entities/centre-designation-assignment.config";
import { centreConfig } from "./entities/centre.config";
import { departmentConfig } from "./entities/department.config";
import { designationConfig } from "./entities/designation.config";
import { districtConfig } from "./entities/district.config";
import { memberConfig } from "./entities/member.config";
import { municipalityConfig } from "./entities/municipality.config";
import { newsCategoryConfig } from "./entities/news-category.config";
import { newsConfig } from "./entities/news.config";
import { organizationProfileConfig } from "./entities/organization-profile.config";
import { photoGalleryConfig } from "./entities/photo-gallery.config";
import { provinceConfig } from "./entities/province.config";

// Entity configurations by role
export const ENTITY_CONFIGS = {
  advertisement: advertisementConfig,
  banner: bannerConfig,
  centre: centreConfig,
  "centre-designation-assignment": centreDesignationAssignmentConfig,
  department: departmentConfig,
  designation: designationConfig,
  district: districtConfig,
  member: memberConfig,
  municipality: municipalityConfig,
  "news-category": newsCategoryConfig,
  news: newsConfig,
  "organization-profile": organizationProfileConfig,
  "photo-gallery": photoGalleryConfig,
  province: provinceConfig,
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
export { centreDesignationAssignmentConfig } from "./entities/centre-designation-assignment.config";
export { centreConfig } from "./entities/centre.config";
export { departmentConfig } from "./entities/department.config";
export { designationConfig } from "./entities/designation.config";
export { districtConfig } from "./entities/district.config";
export { memberConfig } from "./entities/member.config";
export { municipalityConfig } from "./entities/municipality.config";
export { newsCategoryConfig } from "./entities/news-category.config";
export { newsConfig } from "./entities/news.config";
export { organizationProfileConfig } from "./entities/organization-profile.config";
export { photoGalleryConfig } from "./entities/photo-gallery.config";
export { provinceConfig } from "./entities/province.config";

// Re-export column definitions for direct access
export { advertisementColumns } from "./entities/advertisement.config";
export { bannerColumns } from "./entities/banner.config";
export { centreDesignationAssignmentColumns } from "./entities/centre-designation-assignment.config";
export { centreColumns } from "./entities/centre.config";
export { departmentColumns } from "./entities/department.config";
export { designationColumns } from "./entities/designation.config";
export { districtColumns } from "./entities/district.config";
export { memberColumns } from "./entities/member.config";
export { municipalityColumns } from "./entities/municipality.config";
export { newsCategoryColumns } from "./entities/news-category.config";
export { newsColumns } from "./entities/news.config";
export { organizationProfileColumns } from "./entities/organization-profile.config";
export { photoGalleryColumns } from "./entities/photo-gallery.config";
export { provinceColumns } from "./entities/province.config";
