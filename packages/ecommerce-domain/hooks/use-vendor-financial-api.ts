/**
 * Vendor Financial API Hooks
 *
 * Custom hooks for vendor banking, payouts, and financial transactions.
 * Provides reusable operations for the vendor financial management UI.
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@lapsi/shared/api/client";
import { toast } from "sonner";
import type {
  VendorBankAccountDto,
  CreateVendorBankAccountDto,
  UpdateVendorBankAccountDto,
  VendorKycDocumentDto,
  UploadKycDocumentDto,
  KycComplianceStatusDto,
  VendorBalanceDto,
  VendorTransactionDto,
  VendorTransactionFilterDto,
  VendorPayoutDto,
  RequestPayoutDto,
  CancelPayoutDto,
  PayoutEligibilityDto,
  VendorFinancialStatsDto,
  VendorPayoutScheduleDto,
  ConfigurePayoutScheduleDto,
} from "../models/vendor-financial";
import { PaginatedResponse } from "../models/common";

export function useVendorFinancialApi() {
  const queryClient = useQueryClient();

  // ============================================================================
  // BANK ACCOUNT MANAGEMENT
  // ============================================================================

  /**
   * Get all bank accounts for the current vendor
   */
  const useGetBankAccounts = () => {
    return useQuery<VendorBankAccountDto[]>({
      queryKey: ["vendor", "banking", "accounts"],
      queryFn: async () => {
        const response = await apiClient.get<VendorBankAccountDto[]>("/vendor/banking/accounts");
        return response.data || [];
      },
    });
  };

  /**
   * Get a single bank account by ID
   */
  const useGetBankAccount = (accountId?: number) => {
    return useQuery<VendorBankAccountDto>({
      queryKey: ["vendor", "banking", "accounts", accountId],
      queryFn: async () => {
        const response = await apiClient.get<VendorBankAccountDto>(`/vendor/banking/accounts/${accountId}`);
        return response.data;
      },
      enabled: !!accountId,
    });
  };

  /**
   * Create a new bank account
   */
  const useCreateBankAccount = () => {
    return useMutation({
      mutationFn: async (data: CreateVendorBankAccountDto) => {
        const response = await apiClient.post<VendorBankAccountDto>("/vendor/banking/accounts", data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "accounts"] });
        toast.success("Bank account added successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to add bank account");
      },
    });
  };

  /**
   * Update an existing bank account
   */
  const useUpdateBankAccount = () => {
    return useMutation({
      mutationFn: async ({ id, data }: { id: number; data: UpdateVendorBankAccountDto }) => {
        const response = await apiClient.put<VendorBankAccountDto>(`/vendor/banking/accounts/${id}`, data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "accounts"] });
        toast.success("Bank account updated successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to update bank account");
      },
    });
  };

  /**
   * Delete a bank account
   */
  const useDeleteBankAccount = () => {
    return useMutation({
      mutationFn: async (accountId: number) => {
        await apiClient.delete(`/vendor/banking/accounts/${accountId}`);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "accounts"] });
        toast.success("Bank account deleted successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to delete bank account");
      },
    });
  };

  /**
   * Set a bank account as primary
   */
  const useSetPrimaryAccount = () => {
    return useMutation({
      mutationFn: async (accountId: number) => {
        const response = await apiClient.post<VendorBankAccountDto>(`/vendor/banking/accounts/${accountId}/set-primary`);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "accounts"] });
        toast.success("Primary account updated");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to set primary account");
      },
    });
  };

  // ============================================================================
  // KYC DOCUMENT MANAGEMENT
  // ============================================================================

  /**
   * Get all KYC documents
   */
  const useGetKycDocuments = () => {
    return useQuery<VendorKycDocumentDto[]>({
      queryKey: ["vendor", "banking", "kyc"],
      queryFn: async () => {
        const response = await apiClient.get<VendorKycDocumentDto[]>("/vendor/banking/kyc");
        return response.data || [];
      },
    });
  };

  /**
   * Upload a KYC document
   */
  const useUploadKycDocument = () => {
    return useMutation({
      mutationFn: async (data: UploadKycDocumentDto) => {
        const response = await apiClient.post<VendorKycDocumentDto>("/vendor/banking/kyc", data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "kyc"] });
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "kyc", "compliance"] });
        toast.success("KYC document uploaded successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to upload KYC document");
      },
    });
  };

  /**
   * Delete a KYC document
   */
  const useDeleteKycDocument = () => {
    return useMutation({
      mutationFn: async (documentId: number) => {
        await apiClient.delete(`/vendor/banking/kyc/${documentId}`);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "kyc"] });
        queryClient.invalidateQueries({ queryKey: ["vendor", "banking", "kyc", "compliance"] });
        toast.success("KYC document deleted successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to delete KYC document");
      },
    });
  };

  /**
   * Get KYC compliance status
   */
  const useGetKycCompliance = () => {
    return useQuery<KycComplianceStatusDto>({
      queryKey: ["vendor", "banking", "kyc", "compliance"],
      queryFn: async () => {
        const response = await apiClient.get<KycComplianceStatusDto>("/vendor/banking/kyc/compliance-status");
        return response.data;
      },
    });
  };

  // ============================================================================
  // BALANCE & TRANSACTIONS
  // ============================================================================

  /**
   * Get vendor balance
   */
  const useGetBalance = () => {
    return useQuery<VendorBalanceDto>({
      queryKey: ["vendor", "finance", "balance"],
      queryFn: async () => {
        const response = await apiClient.get<VendorBalanceDto>("/vendor/finance/balance");
        return response.data;
      },
    });
  };

  /**
   * Get paginated transactions with filters
   */
  const useGetTransactions = (filters?: VendorTransactionFilterDto) => {
    return useQuery<PaginatedResponse<VendorTransactionDto>>({
      queryKey: ["vendor", "finance", "transactions", filters],
      queryFn: async () => {
        const response = await apiClient.get<PaginatedResponse<VendorTransactionDto>>("/vendor/finance/transactions", {
          params: filters,
        });
        return response.data;
      },
    });
  };

  /**
   * Get a single transaction by ID
   */
  const useGetTransaction = (transactionId?: number) => {
    return useQuery<VendorTransactionDto>({
      queryKey: ["vendor", "finance", "transactions", transactionId],
      queryFn: async () => {
        const response = await apiClient.get<VendorTransactionDto>(`/vendor/finance/transactions/${transactionId}`);
        return response.data;
      },
      enabled: !!transactionId,
    });
  };

  // ============================================================================
  // PAYOUT MANAGEMENT
  // ============================================================================

  /**
   * Get paginated payouts
   */
  const useGetPayouts = (filters?: any) => {
    return useQuery<PaginatedResponse<VendorPayoutDto>>({
      queryKey: ["vendor", "finance", "payouts", filters],
      queryFn: async () => {
        const response = await apiClient.get<PaginatedResponse<VendorPayoutDto>>("/vendor/finance/payouts", {
          params: filters,
        });
        return response.data;
      },
    });
  };

  /**
   * Get a single payout by ID
   */
  const useGetPayout = (payoutId?: number) => {
    return useQuery<VendorPayoutDto>({
      queryKey: ["vendor", "finance", "payouts", payoutId],
      queryFn: async () => {
        const response = await apiClient.get<VendorPayoutDto>(`/vendor/finance/payouts/${payoutId}`);
        return response.data;
      },
      enabled: !!payoutId,
    });
  };

  /**
   * Check payout eligibility
   */
  const useCheckPayoutEligibility = () => {
    return useQuery<PayoutEligibilityDto>({
      queryKey: ["vendor", "finance", "payouts", "eligibility"],
      queryFn: async () => {
        const response = await apiClient.get<PayoutEligibilityDto>("/vendor/finance/payouts/check-eligibility");
        return response.data;
      },
    });
  };

  /**
   * Request a payout
   */
  const useRequestPayout = () => {
    return useMutation({
      mutationFn: async (data: RequestPayoutDto) => {
        const response = await apiClient.post<VendorPayoutDto>("/vendor/finance/payouts", data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "finance", "balance"] });
        queryClient.invalidateQueries({ queryKey: ["vendor", "finance", "payouts"] });
        queryClient.invalidateQueries({ queryKey: ["vendor", "finance", "stats"] });
        toast.success("Payout requested successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to request payout");
      },
    });
  };

  /**
   * Cancel a payout
   */
  const useCancelPayout = () => {
    return useMutation({
      mutationFn: async (data: CancelPayoutDto) => {
        const response = await apiClient.post<VendorPayoutDto>("/vendor/finance/payouts/cancel", data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "finance", "balance"] });
        queryClient.invalidateQueries({ queryKey: ["vendor", "finance", "payouts"] });
        toast.success("Payout cancelled successfully");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to cancel payout");
      },
    });
  };

  /**
   * Get payout schedule
   */
  const useGetPayoutSchedule = () => {
    return useQuery<VendorPayoutScheduleDto>({
      queryKey: ["vendor", "finance", "payout-schedule"],
      queryFn: async () => {
        const response = await apiClient.get<VendorPayoutScheduleDto>("/vendor/finance/payout-schedule");
        return response.data;
      },
    });
  };

  /**
   * Configure payout schedule
   */
  const useConfigurePayoutSchedule = () => {
    return useMutation({
      mutationFn: async (data: ConfigurePayoutScheduleDto) => {
        const response = await apiClient.post<VendorPayoutScheduleDto>("/vendor/finance/payout-schedule", data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["vendor", "finance", "payout-schedule"] });
        toast.success("Payout schedule updated");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to update payout schedule");
      },
    });
  };

  /**
   * Get financial statistics
   */
  const useGetFinancialStats = () => {
    return useQuery<VendorFinancialStatsDto>({
      queryKey: ["vendor", "finance", "stats"],
      queryFn: async () => {
        const response = await apiClient.get<VendorFinancialStatsDto>("/vendor/finance/stats");
        return response.data;
      },
    });
  };

  return {
    // Bank Accounts
    useGetBankAccounts,
    useGetBankAccount,
    useCreateBankAccount,
    useUpdateBankAccount,
    useDeleteBankAccount,
    useSetPrimaryAccount,

    // KYC Documents
    useGetKycDocuments,
    useUploadKycDocument,
    useDeleteKycDocument,
    useGetKycCompliance,

    // Balance & Transactions
    useGetBalance,
    useGetTransactions,
    useGetTransaction,

    // Payouts
    useGetPayouts,
    useGetPayout,
    useCheckPayoutEligibility,
    useRequestPayout,
    useCancelPayout,
    useGetPayoutSchedule,
    useConfigurePayoutSchedule,
    useGetFinancialStats,
  };
}
