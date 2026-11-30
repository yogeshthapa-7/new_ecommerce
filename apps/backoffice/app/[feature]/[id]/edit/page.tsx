"use client";

import GenericForm from "@/components/generic-form";
import {
  ENTITY_CONFIGS,
  getEntityConfig,
} from "@lapsi/ecommerce-domain/config/entity-configs";
import { FormActions } from "@lapsi/ui/blocks/crud/generic-create-form";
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
  const { feature, id }: { feature: string; id: number } = use(params);

  const isFeature = (feature || "").toLowerCase() in ENTITY_CONFIGS;
  if (!isFeature) {
    throw new Error("Feature not found");
  }
  const config = getEntityConfig(feature as any, "admin");
  const formId = `${config.entityName}-form`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{config.meta.title} </CardTitle>
        <CardDescription>{config.meta.subtitle}</CardDescription>
        <CardAction>
          <FormActions formId={formId} />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4 my-4">
        <GenericForm id={id} feature={feature} actionType={"update"} />
      </CardContent>
      <CardFooter>
        <FormActions formId={formId} />
      </CardFooter>
    </Card>
  );
}
