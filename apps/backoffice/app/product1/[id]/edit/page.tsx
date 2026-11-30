"use client";

import GenericForm from "@/components/generic-form";
import { ENTITY_CONFIGS, getEntityConfig } from "@lapsi/ecommerce-domain/config/entity-configs";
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
  params: Promise<{ id: number }>;
}) {
  const { id }: { id: number } = use(params);

  const config = getEntityConfig("product", "vendor");
  const formId = `${config.entityName}-form`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Product</CardTitle>
        <CardDescription>
          Update product details and save changes
        </CardDescription>
        <CardAction>
          <FormActions formId={formId} />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4 my-4">
        <GenericForm id={id} feature="product" actionType="update" />
      </CardContent>
      <CardFooter>
        <FormActions formId={formId} />
      </CardFooter>
    </Card>
  );
}
