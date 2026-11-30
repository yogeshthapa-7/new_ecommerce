import type {
  CreateVendorShippingMethodDto,
  InviteTeamMemberDto,
  SetVacationModeDto,
  UpdateTeamMemberDto,
  UpdateVendorNotificationSettingsDto,
  UpdateVendorOperationalSettingsDto,
  UpdateVendorPoliciesDto,
  UpdateVendorShippingMethodDto,
  UpdateVendorStoreSettingsDto,
  VendorNotificationSettingsDto,
  VendorOperationalSettingsDto,
  VendorPoliciesDto,
  VendorSettingsOverviewDto,
  VendorShippingMethodDto,
  VendorStoreSettingsDto,
  VendorTeamMemberDto,
} from "../models/vendor-settings";
import { useMutation, useQuery, useQueryClient, UseQueryResult } from "@tanstack/react-query";
import { apiClient } from "@lapsi/shared/api/client";

const SETTINGS_BASE_URL = "/api/vendor/settings";

// ===== OVERVIEW =====

export function useGetSettingsOverview() {
  return useQuery({
    queryKey: ["vendor", "settings", "overview"],
    queryFn: async () => {
      const response = await apiClient.get<VendorSettingsOverviewDto>(`${SETTINGS_BASE_URL}/overview`);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// ===== STORE SETTINGS =====

export function useGetStoreSettings() {
  return useQuery({
    queryKey: ["vendor", "settings", "store"],
    queryFn: async () => {
      const response = await apiClient.get<VendorStoreSettingsDto>(`${SETTINGS_BASE_URL}/store`);
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useUpdateStoreSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateVendorStoreSettingsDto) => {
      const response = await apiClient.put<VendorStoreSettingsDto>(`${SETTINGS_BASE_URL}/store`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "store"] });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useSetVacationMode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: SetVacationModeDto) => {
      const response = await apiClient.post<VendorStoreSettingsDto>(
        `${SETTINGS_BASE_URL}/store/vacation-mode`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "store"] });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

// ===== POLICIES =====

export function useGetPolicies() {
  return useQuery({
    queryKey: ["vendor", "settings", "policies"],
    queryFn: async () => {
      const response = await apiClient.get<VendorPoliciesDto>(`${SETTINGS_BASE_URL}/policies`);
      return response.data;
    },
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
}

export function useUpdatePolicies() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateVendorPoliciesDto) => {
      const response = await apiClient.put<VendorPoliciesDto>(`${SETTINGS_BASE_URL}/policies`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "policies"] });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

// ===== SHIPPING METHODS =====

export function useGetShippingMethods() {
  return useQuery({
    queryKey: ["vendor", "settings", "shipping-methods"],
    queryFn: async () => {
      const response = await apiClient.get<VendorShippingMethodDto[]>(
        `${SETTINGS_BASE_URL}/shipping-methods`
      );
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useGetShippingMethod(methodId: number | null) {
  return useQuery({
    queryKey: ["vendor", "settings", "shipping-methods", methodId],
    queryFn: async () => {
      const response = await apiClient.get<VendorShippingMethodDto>(
        `${SETTINGS_BASE_URL}/shipping-methods/${methodId}`
      );
      return response.data;
    },
    enabled: !!methodId,
    staleTime: 10 * 60 * 1000,
  });
}

export function useCreateShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateVendorShippingMethodDto) => {
      const response = await apiClient.post<VendorShippingMethodDto>(
        `${SETTINGS_BASE_URL}/shipping-methods`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "shipping-methods"],
      });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useUpdateShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: UpdateVendorShippingMethodDto;
    }) => {
      const response = await apiClient.put<VendorShippingMethodDto>(
        `${SETTINGS_BASE_URL}/shipping-methods/${id}`,
        data
      );
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "shipping-methods"],
      });
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "shipping-methods", id],
      });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useDeleteShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await apiClient.delete<boolean>(`${SETTINGS_BASE_URL}/shipping-methods/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "shipping-methods"],
      });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useReorderShippingMethods() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (methodIds: number[]) => {
      const response = await apiClient.post<boolean>(
        `${SETTINGS_BASE_URL}/shipping-methods/reorder`,
        methodIds
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "shipping-methods"],
      });
    },
  });
}

// ===== OPERATIONAL SETTINGS =====

export function useGetOperationalSettings() {
  return useQuery({
    queryKey: ["vendor", "settings", "operational"],
    queryFn: async () => {
      const response = await apiClient.get<VendorOperationalSettingsDto>(
        `${SETTINGS_BASE_URL}/operational`
      );
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useUpdateOperationalSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateVendorOperationalSettingsDto) => {
      const response = await apiClient.put<VendorOperationalSettingsDto>(
        `${SETTINGS_BASE_URL}/operational`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "operational"],
      });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

// ===== NOTIFICATION SETTINGS =====

export function useGetNotificationSettings() {
  return useQuery({
    queryKey: ["vendor", "settings", "notifications"],
    queryFn: async () => {
      const response = await apiClient.get<VendorNotificationSettingsDto>(
        `${SETTINGS_BASE_URL}/notifications`
      );
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useUpdateNotificationSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateVendorNotificationSettingsDto) => {
      const response = await apiClient.put<VendorNotificationSettingsDto>(
        `${SETTINGS_BASE_URL}/notifications`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "notifications"],
      });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

// ===== TEAM MEMBERS =====

export function useGetTeamMembers(): UseQueryResult<VendorTeamMemberDto[]> {
  return useQuery({
    queryKey: ["vendor", "settings", "team"],
    queryFn: async () => {
      const response = await apiClient.get<VendorTeamMemberDto[]>(`${SETTINGS_BASE_URL}/team`);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useGetTeamMember(memberId: number | null) {
  return useQuery({
    queryKey: ["vendor", "settings", "team", memberId],
    queryFn: async () => {
      const response = await apiClient.get<VendorTeamMemberDto>(`${SETTINGS_BASE_URL}/team/${memberId}`);
      return response.data;
    },
    enabled: !!memberId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useInviteTeamMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: InviteTeamMemberDto) => {
      const response = await apiClient.post<VendorTeamMemberDto>(`${SETTINGS_BASE_URL}/team`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "team"] });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useUpdateTeamMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateTeamMemberDto }) => {
      const response = await apiClient.put<VendorTeamMemberDto>(
        `${SETTINGS_BASE_URL}/team/${id}`,
        data
      );
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "team"] });
      queryClient.invalidateQueries({
        queryKey: ["vendor", "settings", "team", id],
      });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useRemoveTeamMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await apiClient.delete<boolean>(`${SETTINGS_BASE_URL}/team/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "team"] });
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "overview"] });
    },
  });
}

export function useResendInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await apiClient.post<boolean>(
        `${SETTINGS_BASE_URL}/team/${id}/resend-invitation`,
        {}
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "settings", "team"] });
    },
  });
}
