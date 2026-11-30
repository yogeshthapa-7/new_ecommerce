/**
 * Vendor Financial Management Models
 *
 * TypeScript types for banking, payouts, and financial transactions.
 */

// ============================================================================
// BANK ACCOUNT TYPES
// ============================================================================

export interface VendorBankAccountDto {
  id: number;
  vendorId: number;
  bankName: string;
  accountHolderName: string;
  accountNumber: string; // Masked in responses
  branch?: string;
  swiftCode?: string;
  ifscCode?: string;
  accountType?: string; // Savings, Current, Business
  isPrimary: boolean;
  verificationStatus: string; // Pending, Verified, Rejected
  status: string; // Active, Inactive
  createdAt: string;
  updatedAt: string;
}

export interface CreateVendorBankAccountDto {
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  branch?: string;
  swiftCode?: string;
  ifscCode?: string;
  accountType?: string;
  isPrimary: boolean;
}

export interface UpdateVendorBankAccountDto {
  bankName?: string;
  accountHolderName?: string;
  branch?: string;
  swiftCode?: string;
  ifscCode?: string;
  accountType?: string;
}

export interface SetPrimaryBankAccountDto {
  accountId: number;
}

// ============================================================================
// KYC DOCUMENT TYPES
// ============================================================================

export interface VendorKycDocumentDto {
  id: number;
  vendorId: number;
  documentType: KycDocumentType;
  documentNumber?: string;
  fileUploadId?: number;
  fileUrl?: string;
  fileName?: string;
  expiryDate?: string;
  verificationStatus: KycVerificationStatus;
  verificationNotes?: string;
  uploadedAt: string;
  verifiedAt?: string;
  verifiedBy?: number;
}

export type KycDocumentType = "PAN" | "VAT" | "BusinessRegistration" | "BankStatement" | "Other";

export type KycVerificationStatus = "Pending" | "Verified" | "Rejected" | "Expired";

export interface UploadKycDocumentDto {
  documentType: KycDocumentType;
  documentName: string;
  documentNumber?: string;
  fileId?: string; // File GUID from file upload
  filePath?: string;
  expiryDate?: string;
}

export interface KycComplianceStatusDto {
  isCompliant: boolean;
  hasPan: boolean;
  hasVat: boolean;
  hasBusinessRegistration: boolean;
  expiredDocuments: VendorKycDocumentDto[];
  missingDocuments: KycDocumentType[];
  rejectedDocuments: VendorKycDocumentDto[];
}

// ============================================================================
// BALANCE & TRANSACTION TYPES
// ============================================================================

export interface VendorBalanceDto {
  id: number;
  vendorId: number;
  availableBalance: number; // Can be withdrawn
  pendingBalance: number; // In settlement period
  holdBalance: number; // On hold due to disputes
  totalEarnings: number;
  totalPayouts: number;
  minimumPayoutThreshold: number;
  canRequestPayout: boolean;
  lastPayoutDate?: string;
  nextPayoutDate?: string;
  updatedAt: string;
}

export interface VendorTransactionDto {
  id: number;
  vendorId: number;
  transactionNumber: string;
  transactionType: TransactionType;
  balanceType: BalanceType;
  amount: number;
  runningBalance: number;
  description?: string;
  reference?: string;
  orderId?: number;
  payoutId?: number;
  metadata?: Record<string, any>;
  createdAt: string;
}

export type TransactionType =
  | "Sale"
  | "Commission"
  | "Payout"
  | "Refund"
  | "Adjustment"
  | "Penalty"
  | "Bonus";

export type BalanceType = "Available" | "Pending" | "Hold";

export interface VendorTransactionFilterDto {
  transactionType?: TransactionType;
  balanceType?: BalanceType;
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  pageNumber?: number;
  pageSize?: number;
}

// ============================================================================
// PAYOUT TYPES
// ============================================================================

export interface VendorPayoutDto {
  id: number;
  vendorId: number;
  payoutNumber: string;
  requestedAmount: number;
  fee: number;
  netAmount: number;
  status: PayoutStatus;
  bankAccountId: number;
  bankAccountNumber?: string; // Masked
  bankName?: string;
  transactionId?: number;
  transactionReference?: string;
  requestedAt: string;
  processedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  notes?: string;
}

export type PayoutStatus = "Pending" | "Processing" | "Completed" | "Failed" | "Cancelled";

export interface RequestPayoutDto {
  amount: number;
  bankAccountId: number;
  notes?: string;
}

export interface CancelPayoutDto {
  payoutId: number;
  reason: string;
}

export interface PayoutEligibilityDto {
  isEligible: boolean;
  availableBalance: number;
  minimumThreshold: number;
  hasVerifiedBankAccount: boolean;
  isKycCompliant: boolean;
  reasons: string[];
}

export interface VendorPayoutHistoryDto {
  id: number;
  payoutId: number;
  status: PayoutStatus;
  notes?: string;
  changedBy?: number;
  changedByName?: string;
  changedAt: string;
}

// ============================================================================
// PAYOUT SCHEDULE TYPES
// ============================================================================

export interface VendorPayoutScheduleDto {
  id: number;
  vendorId: number;
  isAutoPayoutEnabled: boolean;
  frequency: PayoutFrequency;
  minimumAmount: number;
  nextPayoutDate?: string;
  lastPayoutDate?: string;
  createdAt: string;
  updatedAt: string;
}

export type PayoutFrequency = "Weekly" | "BiWeekly" | "Monthly";

export interface ConfigurePayoutScheduleDto {
  isAutoPayoutEnabled: boolean;
  frequency?: PayoutFrequency;
  minimumAmount?: number;
}

// ============================================================================
// FINANCIAL STATISTICS TYPES
// ============================================================================

export interface VendorFinancialStatsDto {
  // Balance Summary
  availableBalance: number;
  pendingBalance: number;
  holdBalance: number;

  // Earnings
  totalEarnings: number;
  totalCommission: number;
  totalPayouts: number;
  netEarnings: number;

  // Period Earnings
  todayEarnings: number;
  weekEarnings: number;
  monthEarnings: number;

  // Payout Statistics
  totalPayoutRequests: number;
  pendingPayouts: number;
  completedPayouts: number;
  failedPayouts: number;
  averagePayoutAmount: number;
  lastPayoutDate?: string;
  nextScheduledPayout?: string;
}

// ============================================================================
// UI HELPER TYPES
// ============================================================================

export const PayoutStatusColors: Record<PayoutStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Processing: "bg-blue-100 text-blue-800 border-blue-300",
  Completed: "bg-green-100 text-green-800 border-green-300",
  Failed: "bg-red-100 text-red-800 border-red-300",
  Cancelled: "bg-gray-100 text-gray-800 border-gray-300",
};

export const TransactionTypeColors: Record<TransactionType, string> = {
  Sale: "bg-green-100 text-green-800 border-green-300",
  Commission: "bg-red-100 text-red-800 border-red-300",
  Payout: "bg-blue-100 text-blue-800 border-blue-300",
  Refund: "bg-orange-100 text-orange-800 border-orange-300",
  Adjustment: "bg-purple-100 text-purple-800 border-purple-300",
  Penalty: "bg-red-100 text-red-800 border-red-300",
  Bonus: "bg-emerald-100 text-emerald-800 border-emerald-300",
};

export const KycDocumentTypeLabels: Record<KycDocumentType, string> = {
  PAN: "PAN Card",
  VAT: "VAT Certificate",
  BusinessRegistration: "Business Registration",
  BankStatement: "Bank Statement",
  Other: "Other Document",
};

export const KycVerificationStatusColors: Record<KycVerificationStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Verified: "bg-green-100 text-green-800 border-green-300",
  Rejected: "bg-red-100 text-red-800 border-red-300",
  Expired: "bg-gray-100 text-gray-800 border-gray-300",
};

export const PayoutFrequencyLabels: Record<PayoutFrequency, string> = {
  Weekly: "Weekly (Every 7 days)",
  BiWeekly: "Bi-Weekly (Every 14 days)",
  Monthly: "Monthly (Every 30 days)",
};
