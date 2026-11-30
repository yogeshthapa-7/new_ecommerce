import { z } from "zod";

// ===== STORE SETTINGS =====

export const BusinessHourSchema = z.object({
  dayOfWeek: z.number().min(0).max(6), // 0 = Sunday, 6 = Saturday
  isClosed: z.boolean(),
  openTime: z.string().nullable().optional(), // "09:00"
  closeTime: z.string().nullable().optional(), // "18:00"
});

export const VendorStoreSettingsSchema = z.object({
  id: z.number(),
  vendorId: z.number().nullable().optional(),
  storeName: z.string().nullable().optional(),
  storeDescription: z.string().nullable().optional(),
  tagline: z.string().max(100).nullable().optional(),
  logoFileId: z.string().uuid().nullable().optional(),
  bannerFileId: z.string().uuid().nullable().optional(),
  faviconFileId: z.string().uuid().nullable().optional(),
  publicEmail: z.string().email().nullable().optional(),
  publicPhone: z.string().max(20).nullable().optional(),
  address: z.string().max(500).nullable().optional(),
  socialMediaLinks: z.record(z.string(), z.string()).nullable().optional(),
  businessHours: z.array(BusinessHourSchema).nullable().optional(),
  isVacationMode: z.boolean(),
  vacationStartDate: z.string().datetime().nullable().optional(),
  vacationEndDate: z.string().datetime().nullable().optional(),
  vacationMessage: z.string().max(500).nullable().optional(),
  primaryColor: z.string().max(7).nullable().optional(), // Hex color
  secondaryColor: z.string().max(7).nullable().optional(),
  metaTitle: z.string().max(200).nullable().optional(),
  metaDescription: z.string().nullable().optional(),
  metaKeywords: z.string().max(500).nullable().optional(),
});

export const UpdateVendorStoreSettingsSchema = z.object({
  storeName: z.string().max(500).nullable().optional(),
  storeDescription: z.string().nullable().optional(),
  tagline: z.string().max(100).nullable().optional(),
  logoFileId: z.string().uuid().nullable().optional(),
  bannerFileId: z.string().uuid().nullable().optional(),
  faviconFileId: z.string().uuid().nullable().optional(),
  publicEmail: z.string().email().max(200).nullable().optional(),
  publicPhone: z.string().max(20).nullable().optional(),
  address: z.string().max(500).nullable().optional(),
  socialMediaLinks: z.record(z.string(), z.string()).nullable().optional(),
  businessHours: z.array(BusinessHourSchema).nullable().optional(),
  primaryColor: z.string().max(7).nullable().optional(),
  secondaryColor: z.string().max(7).nullable().optional(),
  metaTitle: z.string().max(200).nullable().optional(),
  metaDescription: z.string().nullable().optional(),
  metaKeywords: z.string().max(500).nullable().optional(),
});

export const SetVacationModeSchema = z.object({
  isVacationMode: z.boolean(),
  vacationStartDate: z.string().datetime().nullable().optional(),
  vacationEndDate: z.string().datetime().nullable().optional(),
  vacationMessage: z.string().max(500).nullable().optional(),
});

export type BusinessHourDto = z.infer<typeof BusinessHourSchema>;
export type VendorStoreSettingsDto = z.infer<typeof VendorStoreSettingsSchema>;
export type UpdateVendorStoreSettingsDto = z.infer<typeof UpdateVendorStoreSettingsSchema>;
export type SetVacationModeDto = z.infer<typeof SetVacationModeSchema>;

// ===== POLICIES =====

export const VendorPoliciesSchema = z.object({
  id: z.number(),
  vendorId: z.number().nullable().optional(),
  shippingPolicy: z.string().nullable().optional(),
  returnPolicy: z.string().nullable().optional(),
  returnWindowDays: z.number().min(0).max(365).nullable().optional(),
  allowReturns: z.boolean(),
  warrantyPolicy: z.string().nullable().optional(),
  warrantyPeriodMonths: z.number().min(0).max(120).nullable().optional(),
  privacyPolicy: z.string().nullable().optional(),
  termsAndConditions: z.string().nullable().optional(),
  customerServicePolicy: z.string().nullable().optional(),
});

export const UpdateVendorPoliciesSchema = z.object({
  shippingPolicy: z.string().nullable().optional(),
  returnPolicy: z.string().nullable().optional(),
  returnWindowDays: z.number().min(0).max(365).nullable().optional(),
  allowReturns: z.boolean().default(true),
  warrantyPolicy: z.string().nullable().optional(),
  warrantyPeriodMonths: z.number().min(0).max(120).nullable().optional(),
  privacyPolicy: z.string().nullable().optional(),
  termsAndConditions: z.string().nullable().optional(),
  customerServicePolicy: z.string().nullable().optional(),
});

export type VendorPoliciesDto = z.infer<typeof VendorPoliciesSchema>;
export type UpdateVendorPoliciesDto = z.infer<typeof UpdateVendorPoliciesSchema>;

// ===== SHIPPING METHODS =====

export const VendorShippingMethodSchema = z.object({
  id: z.number(),
  vendorId: z.number().nullable().optional(),
  methodName: z.string().min(1).max(100),
  description: z.string().max(500).nullable().optional(),
  shippingCost: z.number().min(0),
  freeShippingThreshold: z.number().min(0).nullable().optional(),
  estimatedDeliveryTime: z.string().max(100).nullable().optional(),
  isNationwide: z.boolean(),
  coveredProvinces: z.array(z.number()).nullable().optional(),
  coveredDistricts: z.array(z.number()).nullable().optional(),
  isActive: z.boolean(),
  displayOrder: z.number().nullable().optional(),
  maxWeightKg: z.number().min(0).max(10000).nullable().optional(),
  maxDimensionCm: z.number().min(0).max(1000).nullable().optional(),
});

export const CreateVendorShippingMethodSchema = z.object({
  methodName: z.string().min(1).max(100),
  description: z.string().max(500).nullable().optional(),
  shippingCost: z.number().min(0).max(100000),
  freeShippingThreshold: z.number().min(0).max(1000000).nullable().optional(),
  estimatedDeliveryTime: z.string().max(100).nullable().optional(),
  isNationwide: z.boolean().default(true),
  coveredProvinces: z.array(z.number()).nullable().optional(),
  coveredDistricts: z.array(z.number()).nullable().optional(),
  isActive: z.boolean().default(true),
  displayOrder: z.number().nullable().optional(),
  maxWeightKg: z.number().min(0).max(10000).nullable().optional(),
  maxDimensionCm: z.number().min(0).max(1000).nullable().optional(),
});

export const UpdateVendorShippingMethodSchema = CreateVendorShippingMethodSchema;

export type VendorShippingMethodDto = z.infer<typeof VendorShippingMethodSchema>;
export type CreateVendorShippingMethodDto = z.infer<typeof CreateVendorShippingMethodSchema>;
export type UpdateVendorShippingMethodDto = z.infer<typeof UpdateVendorShippingMethodSchema>;

// ===== OPERATIONAL SETTINGS =====

export const VendorOperationalSettingsSchema = z.object({
  id: z.number(),
  vendorId: z.number().nullable().optional(),
  autoAcceptOrders: z.boolean(),
  orderProcessingTimeHours: z.number().min(1).max(168).nullable().optional(),
  maxDailyOrders: z.number().min(0).max(10000).nullable().optional(),
  minimumOrderValue: z.number().min(0).nullable().optional(),
  maximumOrderValue: z.number().min(0).nullable().optional(),
  enableLowStockAlerts: z.boolean(),
  lowStockThreshold: z.number().min(0).max(1000).nullable().optional(),
  allowBackorders: z.boolean(),
  allowPreorders: z.boolean(),
  autoMarkAsShipped: z.boolean(),
  autoMarkAsDelivered: z.boolean(),
  autoSendTrackingEmails: z.boolean(),
  autoRestock: z.boolean(),
  requireOrderNotes: z.boolean(),
  allowCustomerPickup: z.boolean(),
  pickupInstructions: z.string().max(500).nullable().optional(),
  pickupAddress: z.string().max(500).nullable().optional(),
  enableQualityCheck: z.boolean(),
  requirePhotosBeforeShipping: z.boolean(),
});

export const UpdateVendorOperationalSettingsSchema = z.object({
  autoAcceptOrders: z.boolean().default(false),
  orderProcessingTimeHours: z.number().min(1).max(168).nullable().optional(),
  maxDailyOrders: z.number().min(0).max(10000).nullable().optional(),
  minimumOrderValue: z.number().min(0).max(10000000).nullable().optional(),
  maximumOrderValue: z.number().min(0).max(10000000).nullable().optional(),
  enableLowStockAlerts: z.boolean().default(true),
  lowStockThreshold: z.number().min(0).max(1000).nullable().optional(),
  allowBackorders: z.boolean().default(false),
  allowPreorders: z.boolean().default(false),
  autoMarkAsShipped: z.boolean().default(false),
  autoMarkAsDelivered: z.boolean().default(false),
  autoSendTrackingEmails: z.boolean().default(true),
  autoRestock: z.boolean().default(false),
  requireOrderNotes: z.boolean().default(false),
  allowCustomerPickup: z.boolean().default(false),
  pickupInstructions: z.string().max(500).nullable().optional(),
  pickupAddress: z.string().max(500).nullable().optional(),
  enableQualityCheck: z.boolean().default(false),
  requirePhotosBeforeShipping: z.boolean().default(false),
});

export type VendorOperationalSettingsDto = z.infer<typeof VendorOperationalSettingsSchema>;
export type UpdateVendorOperationalSettingsDto = z.infer<typeof UpdateVendorOperationalSettingsSchema>;

// ===== NOTIFICATION SETTINGS =====

export const QuietHoursSchema = z.object({
  startTime: z.string().max(5), // "22:00"
  endTime: z.string().max(5), // "08:00"
});

export const VendorNotificationSettingsSchema = z.object({
  id: z.number(),
  vendorId: z.number().nullable().optional(),
  // Email
  emailNewOrder: z.boolean(),
  emailOrderCancelled: z.boolean(),
  emailOrderReturned: z.boolean(),
  emailLowStock: z.boolean(),
  emailNewReview: z.boolean(),
  emailNewMessage: z.boolean(),
  emailPayoutProcessed: z.boolean(),
  emailProductOutOfStock: z.boolean(),
  emailDailySummary: z.boolean(),
  emailWeeklySummary: z.boolean(),
  emailMonthlySummary: z.boolean(),
  // SMS
  smsNewOrder: z.boolean(),
  smsOrderCancelled: z.boolean(),
  smsLowStock: z.boolean(),
  smsPayoutProcessed: z.boolean(),
  smsCriticalAlerts: z.boolean(),
  // In-App
  inAppNewOrder: z.boolean(),
  inAppOrderCancelled: z.boolean(),
  inAppOrderReturned: z.boolean(),
  inAppLowStock: z.boolean(),
  inAppNewReview: z.boolean(),
  inAppNewMessage: z.boolean(),
  inAppPayoutProcessed: z.boolean(),
  inAppProductOutOfStock: z.boolean(),
  // Frequency
  emailDigestFrequency: z.string().max(20).nullable().optional(),
  smsDigestFrequency: z.string().max(20).nullable().optional(),
  quietHours: QuietHoursSchema.nullable().optional(),
});

export const UpdateVendorNotificationSettingsSchema = VendorNotificationSettingsSchema.omit({ id: true, vendorId: true });

export type QuietHoursDto = z.infer<typeof QuietHoursSchema>;
export type VendorNotificationSettingsDto = z.infer<typeof VendorNotificationSettingsSchema>;
export type UpdateVendorNotificationSettingsDto = z.infer<typeof UpdateVendorNotificationSettingsSchema>;

// ===== TEAM MEMBERS =====

export const VendorTeamMemberSchema = z.object({
  id: z.number(),
  vendorId: z.number().nullable().optional(),
  userId: z.number().nullable().optional(),
  fullName: z.string().min(1).max(200),
  email: z.string().email().max(200),
  phone: z.string().max(20).nullable().optional(),
  role: z.string().min(1).max(50),
  permissions: z.array(z.string()).nullable().optional(),
  isActive: z.boolean(),
  invitationStatus: z.string().max(50).nullable().optional(),
  invitedDate: z.string().datetime().nullable().optional(),
  acceptedDate: z.string().datetime().nullable().optional(),
  lastActiveDate: z.string().datetime().nullable().optional(),
});

export const InviteTeamMemberSchema = z.object({
  fullName: z.string().min(1).max(200),
  email: z.string().email().max(200),
  phone: z.string().max(20).nullable().optional(),
  role: z.string().min(1).max(50).default("Staff"),
  permissions: z.array(z.string()).nullable().optional(),
});

export const UpdateTeamMemberSchema = z.object({
  fullName: z.string().min(1).max(200),
  phone: z.string().max(20).nullable().optional(),
  role: z.string().min(1).max(50),
  permissions: z.array(z.string()).nullable().optional(),
  isActive: z.boolean().default(true),
});

export type VendorTeamMemberDto = z.infer<typeof VendorTeamMemberSchema>;
export type InviteTeamMemberDto = z.infer<typeof InviteTeamMemberSchema>;
export type UpdateTeamMemberDto = z.infer<typeof UpdateTeamMemberSchema>;

// ===== COMPLETE OVERVIEW =====

export const VendorSettingsOverviewSchema = z.object({
  storeSettings: VendorStoreSettingsSchema.nullable().optional(),
  policies: VendorPoliciesSchema.nullable().optional(),
  operationalSettings: VendorOperationalSettingsSchema.nullable().optional(),
  notificationSettings: VendorNotificationSettingsSchema.nullable().optional(),
  shippingMethods: z.array(VendorShippingMethodSchema).nullable().optional(),
  teamMembers: z.array(VendorTeamMemberSchema).nullable().optional(),
});

export type VendorSettingsOverviewDto = z.infer<typeof VendorSettingsOverviewSchema>;

// ===== CONSTANTS =====

export const TEAM_ROLES = [
  { value: "Owner", label: "Owner" },
  { value: "Manager", label: "Manager" },
  { value: "Staff", label: "Staff" },
  { value: "Viewer", label: "Viewer" },
] as const;

export const TEAM_PERMISSIONS = [
  { value: "manage_products", label: "Manage Products" },
  { value: "manage_orders", label: "Manage Orders" },
  { value: "manage_inventory", label: "Manage Inventory" },
  { value: "view_reports", label: "View Reports" },
  { value: "manage_settings", label: "Manage Settings" },
  { value: "manage_team", label: "Manage Team" },
] as const;

export const DAYS_OF_WEEK = [
  { value: 0, label: "Sunday" },
  { value: 1, label: "Monday" },
  { value: 2, label: "Tuesday" },
  { value: 3, label: "Wednesday" },
  { value: 4, label: "Thursday" },
  { value: 5, label: "Friday" },
  { value: 6, label: "Saturday" },
] as const;

export const DIGEST_FREQUENCIES = [
  { value: "immediate", label: "Immediate" },
  { value: "hourly", label: "Hourly" },
  { value: "daily", label: "Daily" },
] as const;
