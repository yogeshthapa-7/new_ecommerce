"use client";

import { OrderDetailInfo, OrderDto } from "@lapsi/ecommerce-domain/models/order";
import { OrderItemDetailPerVendorDto } from "@lapsi/ecommerce-domain/models/order-item-detail";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import VendorApproveDialog from "@lapsi/ui/blocks/crud/vendor-approve-dialog";
import VendorRejectDialog from "@lapsi/ui/blocks/crud/vendor-reject-dialog";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import ApproveButton from "@lapsi/ui/components/buttons/approve-button";
import DeleteButton from "@lapsi/ui/components/buttons/delete-button";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { use } from "react";

export default function Page({ params }: { params: Promise<{ id: number }> }) {
  const { id }: { id: number } = use(params);
  const { useGetItem } = useApiService("order/GetOrderDetailById");
  const getItem = useGetItem<OrderDetailInfo>(id);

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
            data={getItem.data?.detail}
            schema={OrderDto}
            title="Customer Details"
            description="This is Customer Details Page."
            columns={2}
            primarySection
            actions={[
              //For Approve
              <VendorApproveDialog
                key={"approve"}
                featureName="Order"
                itemName={getItem.data.items[0]?.itemName}
                orderItemId={getItem.data.items[0]?.id ?? 0}
              >
                <ApproveButton
                  className="color-green-500 hover:text-green-600"
                  size="sm"
                  variant={"ghost"}
                ></ApproveButton>
                 
              </VendorApproveDialog>,
              //For Reject
              <VendorRejectDialog
                key={"reject"}
                featureName="Order"
                itemName={getItem.data.items[0]?.itemName}
                orderItemId={getItem.data.items[0]?.id ?? 0}
              >
                <DeleteButton
                  className=" text-red-500  hover:text-red-600"
                  size="sm"
                  variant={"ghost"}
                ></DeleteButton>
                 
              </VendorRejectDialog>,
            ]}
          />
          <AutoDetailSection
            className="pt-1"
            data={getItem.data?.items[0] ?? []}
            schema={OrderItemDetailPerVendorDto}
            title="Product Details"
            description="This is Product Details Page."
            columns={2}
            primarySection
          />
        </div>
      )}
    </>
  );
}
