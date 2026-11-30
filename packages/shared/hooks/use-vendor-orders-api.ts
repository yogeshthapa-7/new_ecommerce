// hooks/use-vendor-orders-api.ts
import { useMutation, useQuery, useQueryClient, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "sonner";
import { ApiService, PaginatedResponse } from "../api/client";
import { PUBLIC_API_URL } from "../config";

// Types for vendor order operations
export interface OrderStatsDto {
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  completedOrders: number;
  totalRevenue: number;
  vendorRevenue: number;
}

export interface OrderStatusUpdateDto {
  status: string;
  notes?: string;
}

export interface AddOrderNoteDto {
  note: string;
  isInternalNote: boolean;
}

export interface OrderNoteDto {
  id: string;
  orderId: string;
  note: string;
  isInternalNote: boolean;
  createdBy: string;
  createdAt: string;
}

export interface OrderStatusHistoryDto {
  id: string;
  orderId: string;
  status: string;
  changedBy: string;
  changedAt: string;
  notes?: string;
}

/**
 * Custom hook for vendor order operations
 * Provides methods for order management beyond standard CRUD
 */
export function useVendorOrdersApi() {
  const queryClient = useQueryClient();
  const endpoint = "vendor/orders";
  const baseUrl = `${PUBLIC_API_URL}/api/${endpoint}`;
  const apiService = new ApiService(baseUrl);

  // Get order statistics
  const useGetStats = (options?: UseQueryOptions<OrderStatsDto>) => {
    return useQuery<OrderStatsDto>({
      queryKey: [endpoint, "stats"],
      queryFn: () => apiService.get<OrderStatsDto>("stats"),
      ...options,
    });
  };

  // Get order status history
  const useGetStatusHistory = (
    orderId: string,
    options?: UseQueryOptions<OrderStatusHistoryDto[]>
  ) => {
    return useQuery<OrderStatusHistoryDto[]>({
      queryKey: [endpoint, orderId, "history"],
      queryFn: () => apiService.get<OrderStatusHistoryDto[]>(`${orderId}/history`),
      enabled: !!orderId,
      ...options,
    });
  };

  // Get order notes
  const useGetNotes = (
    orderId: string,
    options?: UseQueryOptions<OrderNoteDto[]>
  ) => {
    return useQuery<OrderNoteDto[]>({
      queryKey: [endpoint, orderId, "notes"],
      queryFn: () => apiService.get<OrderNoteDto[]>(`${orderId}/notes`),
      enabled: !!orderId,
      ...options,
    });
  };

  // Accept order mutation
  const useAcceptOrder = () => {
    return useMutation({
      mutationFn: (orderId: string) => apiService.post(`${orderId}/accept`, {}),
      onSuccess: (_, orderId) => {
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "item", orderId] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "stats"] });
        toast.success("Order accepted successfully");
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || "Failed to accept order");
      },
    });
  };

  // Reject order mutation
  const useRejectOrder = () => {
    return useMutation({
      mutationFn: ({ orderId, reason }: { orderId: string; reason: string }) =>
        apiService.post(`${orderId}/reject`, { reason }),
      onSuccess: (_, { orderId }) => {
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "item", orderId] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "stats"] });
        toast.success("Order rejected successfully");
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || "Failed to reject order");
      },
    });
  };

  // Update order status mutation
  const useUpdateStatus = () => {
    return useMutation({
      mutationFn: ({
        orderId,
        data,
      }: {
        orderId: string;
        data: OrderStatusUpdateDto;
      }) => {
        // Use the update method which handles PUT requests
        const baseService = new ApiService(`${PUBLIC_API_URL}/api/${endpoint}/${orderId}`);
        return baseService.post("status", data);
      },
      onSuccess: (_, { orderId }) => {
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "item", orderId] });
        queryClient.invalidateQueries({ queryKey: [endpoint, orderId, "history"] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "stats"] });
        toast.success("Order status updated successfully");
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || "Failed to update order status");
      },
    });
  };

  // Add order note mutation
  const useAddNote = () => {
    return useMutation({
      mutationFn: ({
        orderId,
        data,
      }: {
        orderId: string;
        data: AddOrderNoteDto;
      }) => apiService.post(`${orderId}/notes`, data),
      onSuccess: (_, { orderId }) => {
        queryClient.invalidateQueries({ queryKey: [endpoint, orderId, "notes"] });
        toast.success("Note added successfully");
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || "Failed to add note");
      },
    });
  };

  return {
    // Query hooks
    useGetStats,
    useGetStatusHistory,
    useGetNotes,

    // Mutation hooks
    useAcceptOrder,
    useRejectOrder,
    useUpdateStatus,
    useAddNote,
  };
}
