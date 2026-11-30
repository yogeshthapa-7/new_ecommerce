"use client";

import { getEntityConfig } from "@lapsi/ecommerce-domain/config/entity-configs";
import { GenericEntityPage } from "@lapsi/ui/blocks/crud/generic-entity-page";

export default function Page() {
  const config = getEntityConfig("product", "admin");
  return <GenericEntityPage config={config} />;
}
