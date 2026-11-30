"use client";
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import Error500 from "@lapsi/ui/blocks/error-pages/500";

import { VendorDto } from "@lapsi/ecommerce-domain/models/vendor";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { use } from "react";

import { MetadataDetailSection } from "@lapsi/ui/blocks/auto-detail/metadata-detail-section";

import ApproveDialog from "@lapsi/ui/blocks/crud/approve-dialog";
import RejectDialog from "@lapsi/ui/blocks/crud/reject-dialog";

import ApproveButton from "@lapsi/ui/components/buttons/approve-button";
import DeleteButton from "@lapsi/ui/components/buttons/delete-button";

export default function Page({ params }: { params: Promise<{ id: number }> }) {
  const { id }: { id: number } = use(params);
  const { useGetItem } = useApiService("vendor");

  const getItem = useGetItem<VendorDto>(id);
  const vendorTypeLabelMap: Record<number, string> = {
    1: "Sole Proprietorship",
    2: "Partnership",
    3: "LLC",
    4: "Corporation",
    5: "Non-Profit",
  };

  if (getItem.isLoading) {
    return <SkeletonCard />;
  }
  if (getItem.isError) {
    return <Error500 />;
  }
  return (
    <>
      {/* <BreadcrumbSection /> */}
      {getItem.data && (
        <div className="mt-4 space-y-6">
          <AutoDetailSection
            data={{
              ...getItem.data,
              type: vendorTypeLabelMap[Number(getItem.data.type)],
            }}
            columns={2}
            className="p-4"
            schema={VendorDto.pick({
              id: true,
              updateKey: true,
              name: true,
              type: true,
              vatPan: true,
              provinceName: true,
              districtName: true,
              municipalityName: true,
              wardNo: true,
              tole: true,
              streetName: true,
            })}
            title="Business Information"
            description="Vendors are used to categorize products for better organization and searchability."
            primarySection
            actions={[
              //For Approve
              <ApproveDialog
                key={"approve"}
                featureName="Vendor"
                itemUpdateKey={getItem.data.updateKey}
                itemName={getItem.data.name}
              >
                <ApproveButton
                  className="color-green-500 hover:text-green-600"
                  size="sm"
                  variant={"ghost"}
                ></ApproveButton>
                 
              </ApproveDialog>,
              //For Reject
              <RejectDialog
                key={"reject"}
                featureName="Vendor"
                itemUpdateKey={getItem.data.updateKey}
                itemName={getItem.data.name}
              >
                <DeleteButton
                  className=" text-red-500  hover:text-red-600"
                  size="sm"
                  variant={"ghost"}
                ></DeleteButton>
                 
              </RejectDialog>,
            ]}
          />

          <AutoDetailSection
            className="p-4"
            data={getItem.data}
            schema={VendorDto.pick({
              contactName: true,
              contactEmail: true,
              contactPhone: true,
              websiteUrl: true,
            })}
            title="Contact Information"
            columns={2}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <AutoDetailSection
              className="p-4"
              data={getItem.data}
              schema={VendorDto.pick({
                bankAccountInfo: true,
              })}
              title="Banking Information"
              columns={2}
            />

            <AutoDetailSection
              className="p-4"
              data={getItem.data}
              schema={VendorDto.pick({
                description: true,
                logoImage: true,
                socialMediaLinks: true,
              })}
              title="Business Details"
              columns={2}
            />
          </div>

          <MetadataDetailSection data={getItem.data!} />
        </div>
      )}
    </>
  );
}
