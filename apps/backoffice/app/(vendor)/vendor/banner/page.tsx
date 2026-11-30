"use client";

import { GenericEntityPage } from "@lapsi/ui/blocks/crud/generic-entity-page";
import { getEntityConfig } from "@lapsi/ecommerce-domain/config/entity-configs";

export default function VendorBannerPage() {
  const config = getEntityConfig("banner", "vendor");

  return <GenericEntityPage config={config} />;
}
