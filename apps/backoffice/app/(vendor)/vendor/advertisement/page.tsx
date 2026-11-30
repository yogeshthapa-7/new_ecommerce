"use client";

import { getEntityConfig } from "@lapsi/ecommerce-domain/config/entity-configs";
import { GenericEntityPage } from "@lapsi/ui/blocks/crud/generic-entity-page";

export default function VendorAdvertisementPage() {
  const config = getEntityConfig("advertisement", "vendor");

  return <GenericEntityPage config={config} />;
}
