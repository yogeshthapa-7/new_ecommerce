"use client";

import {
  ENTITY_CONFIGS,
  getEntityConfig,
} from "@lapsi/portal-domain/config/entity-configs";
import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import {
  CreateDto,
  DetailDto,
  ListDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import { RecordStatusOptions } from "@lapsi/shared/types/record-status-options";
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import { MetadataDetailSection } from "@lapsi/ui/blocks/auto-detail/metadata-detail-section";
import ApproveDialog from "@lapsi/ui/blocks/crud/approve-dialog";
import DeleteDialog from "@lapsi/ui/blocks/crud/delete-dialog";
import RejectDialog from "@lapsi/ui/blocks/crud/reject-dialog";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import DeleteButton from "@lapsi/ui/components/buttons/delete-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@lapsi/ui/components/dropdown-menu";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { Edit3, MoreVertical } from "lucide-react";
import Link from "next/link";
import { ReactElement, use } from "react";
import z from "zod";

export default function Page({
  params,
}: {
  params: Promise<{ id: number; feature: string }>;
}) {
  const { id, feature }: { id: number; feature: string } = use(params);
  const isFeature = feature in ENTITY_CONFIGS;
  if (!isFeature) {
    throw new Error("Feature not found");
  }
  //xx: adjust type
  const config = getEntityConfig(feature as any, "admin");

  const { useGetItem } = useApiService(config.apiName);
  const getItem = useGetItem<z.infer<typeof config.schemas.detail>>(id);

  if (getItem.isLoading) {
    return <SkeletonCard />;
  }
  if (getItem.isError) {
    console.log("getItem.error", getItem.error);
    return <Error500 />;
  }

  if (!getItem.data) return <Error500 />;

  return (
    <>
      <BreadcrumbSection />
      <div className="mt-4 space-y-6 grid grid-cols-4 lg:grid-cols-4 gap-4">
        <div className="col-span-3">
          <AutoDetailSection
            className="pt-4"
            title={`${config.meta.titleSecondary} Detail`}
            description={config.meta.subtitle}
            data={getItem.data}
            schema={config.schemas.detail}
            columns={2}
            primarySection
            actions={[
              ...getDefaultDetailActions(
                config as any,
                getItem.data,
                getItem.data.name,
                feature
              ),
            ]}
          />
        </div>
        <div className="col-span-1">
          <MetadataDetailSection data={getItem.data!} />
        </div>
      </div>
    </>
  );
}

const getDefaultDetailActions = <T extends DetailDto>(
  config: EntityConfig<ListDto>,
  item: T,
  itemDisplayName: string,
  featureName: string
) => {
  const actions: ReactElement[] = [];
  if (
    config.permissions.update &&
    [RecordStatusOptions.Pending, RecordStatusOptions.Active].includes(
      item.recordStatus
    )
  ) {
    actions.push(
      <Link href={`/${featureName}/${item.id}/edit`} key="edit" passHref>
        <button className="p-2 rounded-lg hover:bg-secondary">
          <Edit3 className="w-5 h-5" />
        </button>
      </Link>
    );
  }
  // check approve permission
  if (
    config.permissions.delete &&
    item.recordStatus === RecordStatusOptions.Pending
  ) {
    actions.push(
      <ApproveDialog
        key={"approve"}
        featureDisplayName={config.meta.titleSecondary}
        featureName={config.entityName}
        itemUpdateKey={item.updateKey}
        itemName={itemDisplayName}
      ></ApproveDialog>
    );
    actions.push(
      <RejectDialog
        key={"reject"}
        featureDisplayName={config.meta.titleSecondary}
        featureName={config.entityName}
        itemUpdateKey={item.updateKey}
        itemName={itemDisplayName}
      >
        <DeleteButton
          className=" text-red-500  hover:text-red-600 dark:hover:text-blue-100 "
          size="sm"
          variant={"ghost"}
        ></DeleteButton>
         
      </RejectDialog>
    );
  }

  if (
    config.permissions.delete &&
    [
      RecordStatusOptions.Active,
      RecordStatusOptions.Pending,
      RecordStatusOptions.Draft,
    ].includes(item.recordStatus)
  ) {
    actions.push(
      <DropdownMenu key={"extra-actions"}>
        <DropdownMenuTrigger className="p-2 rounded-lg hover:bg-secondary">
          <MoreVertical className="w-5 h-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" className="text-red-600">
            <DeleteDialog
              key={"delete"}
              featureDisplayName={config.meta.titleSecondary}
              featureName={config.entityName}
              itemUpdateKey={item.updateKey}
              itemName={itemDisplayName}
            >
              Delete
            </DeleteDialog>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
  return actions;
};
