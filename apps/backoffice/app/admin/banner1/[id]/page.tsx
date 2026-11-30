"use client";
import {
  BannerDto,
  UpdateBannerDto,
} from "@lapsi/ecommerce-domain/models/banner";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import { use } from "react";
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import { MetadataDetailSection } from "@lapsi/ui/blocks/auto-detail/metadata-detail-section";
// import { GenericUpdateAction } from "@lapsi/ui/blocks/crud/generic-update-action";

// Example usage with various field types
export default function Page({ params }: { params: Promise<{ id: number }> }) {
  const { id }: { id: number } = use(params);
  const { useGetItem } = useApiService("banner");
  const getItem = useGetItem<BannerDto>(id);

  if (getItem.isLoading) {
    return <SkeletonCard />;
  }
  if (getItem.isError) {
    console.log("getItem.error", getItem.error);
    return <Error500 />;
  }

  return (
    <>
      <BreadcrumbSection />
      {getItem.data && (
        <div className="mt-4 space-y-6">
          <AutoDetailSection
            className="pt-1"
            data={getItem.data}
            schema={BannerDto}
            title="Banner"
            description="Banners are used to show the advertisement or offer images on the homepage."
            columns={2}
            primarySection
            actions={[
              // TODO: Re-enable when GenericUpdateAction is implemented
              // <GenericUpdateAction
              //   key="update"
              //   id={id}
              //   apiName="banner"
              //   entityName="Banner"
              //   schemas={{
              //     update: UpdateBannerDto,
              //     detail: BannerDto,
              //   }}
              // />,
            ]}
          />
          <MetadataDetailSection data={getItem.data!} />
        </div>
      )}
    </>
  );
}
