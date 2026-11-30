import z, { boolean } from "zod";

import {
  CreateDto,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

import { VendorType } from "@lapsi/ecommerce-domain/enum/vendor-type";

export const VendorFields = z.object({
  userId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "User",
    label: "User",
    endpoint: "user",
    searchKey: "email",
    displayKey: "email",
    valueKey: "id",
  }),
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(250)
    .meta({
      label: "Vendor Name",
      placeholder: "Enter vendor name",
      required: true,
    }),
  type: z.nativeEnum(VendorType).meta({
    label: "Vendor Type",
    type: "select",
    required: true,
  }),
  description: z.string().max(500).nullish().meta({
    label: "Description",
    type: "textarea",
    placeholder: "Enter vendor description",
  }),
  logoImage: z.string().nullish().meta({
    label: "Logo Image",
    type: "file",
  }),
  provinceId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Province",
    label: "Province",
    endpoint: "province",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  provinceName: z.string().nullish().meta({
    label: "Province Name",
  }),
  districtId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "District",
    label: "District",
    endpoint: "district",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  districtName: z.string().nullish().meta({
    label: "District Name",
  }),
  municipalityId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Municipality",
    label: "Municipality",
    endpoint: "municipality",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  municipalityName: z.string().nullish().meta({
    label: "Municipality Name",
  }),
  wardNo: z.coerce.number().int().nullish().meta({
    label: "Ward Number",
    type: "number",
    placeholder: "Enter ward number",
  }),
  tole: z.string().max(100).nullish().meta({
    label: "Tole",
    placeholder: "Enter tole/area name",
  }),
  streetName: z.string().max(200).nullish().meta({
    label: "Street Name",
    placeholder: "Enter street name",
  }),
  registrationNumber: z.string().max(50).nullish().meta({
    label: "Registration Number",
    placeholder: "Enter business registration number",
  }),
  vatPan: z.string().max(50).nullish().meta({
    label: "VAT/PAN",
    placeholder: "Enter VAT/PAN number",
  }),
  contactName: z.string().max(200).nullish().meta({
    label: "Contact Person Name",
    placeholder: "Enter contact person name",
  }),
  contactEmail: z.string().email().nullish().meta({
    label: "Contact Email",
    type: "email",
    placeholder: "Enter contact email",
  }),
  contactPhone: z.string().max(20).nullish().meta({
    label: "Contact Phone",
    placeholder: "Enter contact phone number",
  }),
  websiteUrl: z.string().url().nullish().meta({
    label: "Website URL",
    type: "url",
    placeholder: "Enter website URL",
  }),
  socialMediaLinks: z.string().nullish().meta({
    label: "Social Media Links",
    type: "textarea",
    placeholder: "Enter social media links (JSON format)",
  }),
  bankAccountInfo: z.string().nullish().meta({
    label: "Bank Account Information",
    type: "textarea",
    placeholder: "Enter bank account details",
  }),
  verificationDocuments: z.string().nullish().meta({
    label: "Verification Documents",
    type: "file",
  }),
});

//Export Zod objects for validations and parsings
export const VendorDto = VendorFields.extend(DetailDto.shape);
export const CreateVendorDto = VendorFields.extend(CreateDto.shape).extend({
  privacyAccepted: boolean().refine((val) => val == true, {
    message: "You must accept the terms and conditions",
  }),
  termsAccepted: z.boolean().refine((val) => val == true, {
    message: "You must accept the terms and conditions",
  }),
  commissionAccepted: z.boolean().refine((val) => val == true, {
    message: "You must accept the commission structure",
  }),
});
export const UpdateVendorDto = VendorFields.extend(UpdateDto.shape);

// Simplified registration DTO for vendor onboarding
export const VendorRegistrationDto = z.object({
  // Required fields
  userId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "User",
    label: "User",
  }),
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(250)
    .meta({
      label: "Business Name",
      placeholder: "Enter your business name",
      required: true,
    }),
  vendorType: z.nativeEnum(VendorType).meta({
    label: "Business Type",
    type: "select",
    required: true,
  }),
  contactEmail: z.string().email({ message: "Invalid email address" }).meta({
    label: "Contact Email",
    type: "email",
    placeholder: "vendor@example.com",
    required: true,
  }),
  contactPhone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(20)
    .meta({
      label: "Phone Number",
      placeholder: "98XXXXXXXX",
      required: true,
    }),

  // Optional fields
  description: z.string().max(500).optional().meta({
    label: "Business Description",
    type: "textarea",
    placeholder: "Briefly describe your business, products, and services...",
  }),
  provinceId: z.coerce.number().int().optional().meta({
    type: "foreignKey",
    table: "Province",
    label: "Province",
    endpoint: "province",
    searchKey: "provinceName",
    displayKey: "provinceName",
    valueKey: "id",
  }),
  districtId: z.coerce.number().int().optional().meta({
    type: "foreignKey",
    table: "District",
    label: "District",
    endpoint: "district",
    searchKey: "districtName",
    displayKey: "districtName",
    valueKey: "id",
  }),
  municipalityId: z.coerce.number().int().optional().meta({
    type: "foreignKey",
    table: "Municipality",
    label: "Municipality",
    endpoint: "municipality",
    searchKey: "municipalityName",
    displayKey: "municipalityName",
    valueKey: "id",
  }),
  logoImage: z.string().optional().meta({
    label: "Business Logo",
    type: "file",
  }),

  // Required acceptance checkboxes
  privacyAccepted: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must accept the privacy policy",
    })
    .meta({
      required: true,
    }),
  termsAccepted: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    })
    .meta({
      required: true,
    }),
  commissionAccepted: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must accept the commission structure",
    })
    .meta({
      required: true,
    }),
});

//Export types here to use for Generics<T>
export type VendorDto = z.infer<typeof VendorDto>;
export type VendorListDto = z.infer<typeof VendorDto>;
export type CreateVendorDto = z.infer<typeof CreateVendorDto>;
export type UpdateVendorDto = z.infer<typeof UpdateVendorDto>;
export type VendorRegistrationDto = z.infer<typeof VendorRegistrationDto>;
