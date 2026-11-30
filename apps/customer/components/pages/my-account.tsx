"use client";
import { ApiService } from "@lapsi/shared/api/client";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import LogoutDialog from "@lapsi/ui/blocks/crud/logout-dialog";
import { ChevronRight, FileText, LogOut, MapPin, User, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { toast } from "sonner";

interface CategoriesPageProps {
  locale: string;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export interface AddressInfoVM {
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  country: string | null;
  postalCode: string | null;
  isDefault: boolean;
}
export interface UserProfileVM {
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  addressInfo: AddressInfoVM[];
}

export default function MyAccountDrawer({
  locale,
  isOpen,
  setIsOpen,
}: CategoriesPageProps) {
  const token = useAuthStore((state) => state.token);
  const api = new ApiService();
  const [userData, setUserData] = useState<UserProfileVM>();
  const router = useRouter();

  useEffect(() => {
    if (token) {
      fetchUserDetails();
    }
  }, [token]);

  const fetchUserDetails = () => {
    api
      .get<UserProfileVM>("Customer/GetCurrentCustomerDetail")
      .then((data) => {
        setUserData(data);
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[999]"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-[2000] transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-800">My Account</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* User Photo */}
            <div className="flex justify-center mb-4">
              <div className="relative">
                <img
                  src="https://api.dicebear.com/9.x/avataaars/svg?flip=false"
                  alt="User"
                  className="w-24 h-24 rounded-full border-4 border-blue-100"
                />
              </div>
            </div>

            {/* Name + Email */}
            <div className="text-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {userData?.firstName} {userData?.lastName}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{userData?.email}</p>
            </div>

            {/* Address */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center mb-3">
                <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                <h4 className="font-semibold text-gray-800">Address Details</h4>
              </div>

              {userData?.addressInfo?.length ? (
                <div className="space-y-4">
                  {userData.addressInfo.map((addr, index) => (
                    <div
                      key={index}
                      className="text-sm text-gray-700 space-y-1 border-b pb-2"
                    >
                      <p>{addr.addressLine1}</p>
                      {addr.addressLine2 && <p>{addr.addressLine2}</p>}
                      <p>
                        {addr.city}, {addr.country} {addr.postalCode}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  No address details to show!
                </p>
              )}
            </div>

            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 bg-white border rounded-lg hover:bg-gray-100 transition-all">
                <div className="flex items-center">
                  <User className="w-5 h-5 text-gray-600 mr-3" />
                  <span className="font-medium text-gray-800">
                    Edit Profile
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button
                className="w-full flex items-center justify-between p-3 bg-white border rounded-lg hover:bg-gray-100 transition-all"
                onClick={() => router.push("/en/order-history")}
              >
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-gray-600 mr-3" />
                  <span className="font-medium text-gray-800">
                    Order History
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <LogoutDialog
                onConfirm={() => {
                  useAuthStore.getState().clearAuth();
                  setIsOpen(false);
                  router.replace(`/${locale}`);
                }}
              >
                <button className="w-full flex items-center justify-between p-3 bg-white border rounded-lg hover:bg-gray-100 transition-all">
                  <div className="flex items-center">
                    <LogOut className="w-5 h-5 text-red-600 mr-3" />
                    <span className="font-medium text-red-600">Logout</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </LogoutDialog>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
