"use client";
import { CustomUserDto } from "@lapsi/ecommerce-domain/models/custom-user";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { MetadataDetailSection } from "@lapsi/ui/blocks/auto-detail/metadata-detail-section";
import ApproveDialog from "@lapsi/ui/blocks/crud/approve-dialog";
import RejectDialog from "@lapsi/ui/blocks/crud/reject-dialog";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import ApproveButton from "@lapsi/ui/components/buttons/approve-button";
import DeleteButton from "@lapsi/ui/components/buttons/delete-button";
import { Edit3, MoreVertical, Share2 } from "lucide-react";
import { use } from "react";

export default function Page({ params }: { params: Promise<{ id: number }> }) {
  const { id }: { id: number } = use(params);
  const { useGetItem } = useApiService("CustomUser");
  const getItem = useGetItem<CustomUserDto>(id);
  if (getItem.isLoading) {
    return <div>Loading...</div>;
  }
  if (getItem.isError) {
    return <Error500 />;
  }
  return (
    getItem.data && (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-lg font-semibold text-gray-900">
                User Details
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <ApproveDialog
                key={"approve"}
                featureName="CustomUser"
                itemUpdateKey={getItem.data.updateKey}
                itemName={`${getItem.data.firstName} ${getItem.data.lastName || ''}`}
              >
                <ApproveButton
                  className="color-green-500 hover:text-green-600"
                  size="sm"
                  variant={"ghost"}
                ></ApproveButton>
              </ApproveDialog>
              <RejectDialog
                key={"reject"}
                featureName="CustomUser"
                itemUpdateKey={getItem.data.updateKey}
                itemName={`${getItem.data.firstName} ${getItem.data.lastName || ''}`}
              >
                <DeleteButton
                  className=" text-red-500  hover:text-red-600"
                  size="sm"
                  variant={"ghost"}
                ></DeleteButton>
                 
              </RejectDialog>

              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Edit3 className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
          <dl className="space-y-3 grid sm:grid-cols-2 t">
            <div>
              <dt className="text-sm font-medium text-gray-500">First Name</dt>
              <dd className="text-sm text-gray-900">
                {getItem.data?.firstName}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Last Name</dt>
              <dd className="text-sm text-gray-900">{getItem.data.lastName}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="text-sm text-gray-900">
                {getItem.data?.emailAddress}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">
                Mobile Number
              </dt>
              <dd className="text-sm text-gray-900">
                {getItem.data?.mobileNumber}
              </dd>
            </div>
          </dl>
        </div>
        <MetadataDetailSection data={getItem.data!} />
      </div>
    )
  );
}
