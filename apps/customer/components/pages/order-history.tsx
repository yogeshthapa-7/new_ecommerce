"use client";
import { ApiService } from "@lapsi/shared/api/client";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface CategoriesPageProps {
  locale: string;
}
export default function OrderHistory({ locale }: CategoriesPageProps) {
  const [activeTab, setActiveTab] = useState(3);
  const token = useAuthStore((state) => state.token);
  const api = new ApiService();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (token) {
      fetchItem();
    }
  }, [token]);

  const fetchItem = () => {
    api
      .get<any[]>("CartItem/my-cart-items")
      .then((data) => {
        setOrders(data);
      })
      .catch((err) => toast.error(err.message));
  };
  console.log("Orders", orders);

  const getStatusText = (recordStatus: number): string => {
    const statuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Canceled",
    ];
    return statuses[recordStatus] || "Unknown";
  };

  const getStatusColor = (recordStatus: number): string => {
    const colors = {
      0: "bg-yellow-100 text-yellow-800", // Pending
      1: "bg-blue-100 text-blue-800", // Processing
      2: "bg-red-100 text-red-800", // Shipped
      3: "bg-green-100 text-green-800", // Delivered
      4: "bg-red-100 text-red-800", // Canceled
    };
    return (
      colors[recordStatus as keyof typeof colors] || "bg-gray-100 text-gray-800"
    );
  };

  const filteredOrders = orders.filter(
    (item) => item.recordStatus === activeTab
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">
                {filteredOrders.length}{" "}
                {filteredOrders.length === 1 ? "order" : "orders"}
              </span>
            </div>
          </div>

          {/* Tabs in Navbar */}
          <div className="flex gap-1 border-b border-gray-200 -mb-px">
            <button
              onClick={() => setActiveTab(3)}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 3
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Delivered
            </button>
            <button
              onClick={() => setActiveTab(1)}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 1
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Processing
            </button>
            <button
              onClick={() => setActiveTab(2)}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 2
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Shipped
            </button>
            <button
              onClick={() => setActiveTab(0)}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 0
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Pending
            </button>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center shadow-sm">
              <div className="text-gray-300 mb-4">
                <svg
                  className="w-20 h-20 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No orders found
              </h3>
              <p className="text-gray-500">
                You don't have any {getStatusText(activeTab).toLowerCase()}{" "}
                orders yet
              </p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Order ID</p>
                        <p className="text-sm font-semibold text-gray-900">
                          {order.id}
                        </p>
                      </div>
                      <div className="h-6 w-px bg-gray-300"></div>
                      <div>
                        <p className="text-xs text-gray-500">Cart ID</p>
                        <p className="text-sm font-semibold text-gray-900">
                          {order.cartId}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {order.updatedAt && (
                        <p className="text-xs text-gray-500">
                          {new Date(order.updatedAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="px-4 py-3">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900 mb-2">
                        {order.productName}
                      </h3>
                      <div className="flex gap-6 items-center">
                        <div>
                          <p className="text-xs text-gray-500">Qty</p>
                          <p className="text-sm font-bold text-gray-900">
                            {order.quantity}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Price</p>
                          <p className="text-sm font-semibold text-gray-700">
                            Rs. {order.priceAtTime.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total</p>
                          <p className="text-base font-bold text-green-600">
                            Rs.{" "}
                            {(order.priceAtTime * order.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4">
                      <span
                        className={`inline-block px-3 py-1 rounded text-xs font-semibold ${getStatusColor(
                          order.recordStatus
                        )}`}
                      >
                        {/* {getStatusText(order.recordStatus)} */}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
