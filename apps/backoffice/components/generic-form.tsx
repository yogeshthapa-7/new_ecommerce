import {
  ENTITY_CONFIGS,
  getEntityConfig,
} from "@lapsi/ecommerce-domain/config/entity-configs";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { GenericCreateForm } from "@lapsi/ui/blocks/crud/generic-create-form";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import z from "zod";

type GenericFormProps = {
  id: number;
  feature: string;
  actionType: "create" | "update";
};

export default function GenericForm(params: GenericFormProps) {
  const { id, feature, actionType = "create" } = params;
  const isFeature = feature in ENTITY_CONFIGS;
  if (!isFeature) {
    throw new Error("Feature not found");
  }
  const config = getEntityConfig(feature as any, "admin");

  //For edit form, fetch existing data
  const { useGetItem } = useApiService(config.apiName);
  const getItem = useGetItem<z.infer<typeof config.schemas.detail>>(id);

  // Set, dialog titles based on action type
  const dialogTitle = id
    ? `Edit ${config.meta.title}`
    : `Add New ${config.meta.title}`;
  const dialogDescription = id
    ? `Update ${config.meta.subtitle?.toLowerCase()} here. Click save when you're done.`
    : `Create new ${config.meta.subtitle?.toLowerCase()} here. Click save when you're done.`;

  if (actionType === "update") {
    if (getItem.isLoading) {
      return <SkeletonCard />;
    }
    if (getItem.isError) {
      console.log("getItem.error", getItem.error);
      return <Error500 />;
    }

    if (!getItem.data) return <Error500 />;
  }

  return (
    <GenericCreateForm
      config={config as any}
      entityName={config.entityName}
      apiName={config.apiName}
      actionType={actionType}
      defaultValues={getItem.data}
      updateKey={getItem.data?.updateKey}
      excludeFields={config.formConfig?.excludeFields}
      customFields={config.formConfig?.customFields}
      layout={config.formConfig?.layout}
      // open={openDialog}
      // onOpenChange={setOpenDialog}
      dialogTitle={dialogTitle}
      dialogDescription={dialogDescription}
    />
  );
}
