"use client";

import { getDefaultDetailActions } from "@/lib/generics";
import {
  ENTITY_CONFIGS,
  getEntityConfig,
} from "@lapsi/ecommerce-domain/config/entity-configs";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import { MetadataDetailSection } from "@lapsi/ui/blocks/auto-detail/metadata-detail-section";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { usePathname } from "next/navigation";
import { use } from "react";
import z from "zod";

export default function Page({
  params,
}: {
  params: Promise<{ id: number; feature: string }>;
}) {
  let { id, feature }: { id: number; feature: string } = use(params);
  feature = (feature || "").toLowerCase();
  const isFeature = feature in ENTITY_CONFIGS;
  if (!isFeature) {
    throw new Error("Feature not found");
  }
  //xx: adjust type
  const config = getEntityConfig(feature as any, "admin");
  const pathname = usePathname();

  const { useGetItem } = useApiService(config.apiName);
  const getItem = useGetItem<z.infer<typeof config.schemas.detail>>(id);

  if (getItem.isLoading) {
    return <SkeletonCard />;
  }
  if (getItem.isError) {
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
                feature,
                pathname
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
