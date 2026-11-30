"use client";

import {
  ENTITY_CONFIGS,
  getEntityConfig,
} from "@lapsi/ecommerce-domain/config/entity-configs";
import { GenericEntityPage } from "@lapsi/ui/blocks/crud/generic-entity-page";
import { use } from "react";

export default function Page({
  params,
}: {
  params: Promise<{ feature: string }>;
}) {
  const { feature }: { feature: string } = use(params);

  const isFeature = (feature || "").toLowerCase() in ENTITY_CONFIGS;
  console.log("isFeature", isFeature);
  if (!isFeature) {
    throw new Error("Feature not found");
  }
  const config = getEntityConfig(
    feature as keyof typeof ENTITY_CONFIGS,
    "admin" // xx:set from context
  );
  
  return <GenericEntityPage config={config} />;
}
