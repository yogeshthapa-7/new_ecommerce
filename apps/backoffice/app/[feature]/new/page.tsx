"use client";

import GenericForm from "@/components/generic-form";
import {
  ENTITY_CONFIGS,
  getEntityConfig,
} from "@lapsi/ecommerce-domain/config/entity-configs";
import { FormActions } from "@lapsi/ui/blocks/crud/generic-create-form";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { use } from "react";

export default function Page({
  params,
}: {
  params: Promise<{ id: number; feature: string }>;
}) {
  const { feature }: { feature: string } = use(params);

  const isFeature = (feature || "").toLowerCase() in ENTITY_CONFIGS;
  if (!isFeature) {
    throw new Error("Feature not found");
  }
  const config = getEntityConfig(feature as any, "admin");
  const formId = `${config.entityName}-form`;

  return (
    <>
      <BreadcrumbSection />
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>{config.meta.title} </CardTitle>
          <CardDescription>{config.meta.subtitle}</CardDescription>
          <CardAction>
            <FormActions formId={formId} />
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-4 my-4">
          <GenericForm id={0} feature={feature} actionType={"create"} />
        </CardContent>
        <CardFooter>
          <FormActions formId={formId} />
        </CardFooter>
      </Card>
    </>
  );
}
