import {
  CreateDto,
  DetailDto,
  ListDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

// Organization types
export enum OrganizationType {
  MEDIA_HOUSE = "MEDIA_HOUSE",
  NGO = "NGO",
  INGO = "INGO",
  GOVERNMENT = "GOVERNMENT",
  CORPORATE = "CORPORATE",
  EDUCATIONAL = "EDUCATIONAL",
  RELIGIOUS = "RELIGIOUS",
  COOPERATIVE = "COOPERATIVE",
  OTHER = "OTHER",
}

// Organization member specific fields
export const OrganizationMemberFields = z.object({
  organizationName: z.string().min(2, "Organization name is required").max(200),
  organizationNameLocalized: z
    .string()
    .min(2, "Organization name in Nepali is required")
    .max(200),
  organizationType: z.nativeEnum(OrganizationType),
  registrationNumber: z
    .string()
    .min(5, "Registration number is required")
    .max(50),
  panVatNumber: z.string().min(5, "PAN/VAT number is required").max(20),
  establishmentDate: z.coerce.date(),
  websiteUrl: z.string().url(),
  organizationEmail: z.string().email(),
  contactPersonName: z
    .string()
    .min(2, "Contact person name is required")
    .max(100),
  contactPersonNameLocalized: z.string().max(100),
  contactPersonDesignation: z.string().max(100),
  landlineNumber: z.string().max(15),
  organizationLogo: z.string().optional(),
  licenseDocumentation: z.string(),
  organizationDescription: z.string().max(1000),
  organizationDescriptionLocalized: z.string().max(1000),
});

// Organization Member DTOs
export const OrganizationMemberDto = OrganizationMemberFields.extend(
  DetailDto.shape
);

export const ListOrganizationMemberDto = OrganizationMemberFields.extend(
  ListDto.shape
);

export const CreateOrganizationMemberDto = OrganizationMemberFields.extend(
  CreateDto.shape
);

export const UpdateOrganizationMemberDto = OrganizationMemberFields.extend(
  UpdateDto.shape
);

// Export types
export type OrganizationMemberDto = z.infer<typeof OrganizationMemberDto>;
export type ListOrganizationMemberDto = z.infer<
  typeof ListOrganizationMemberDto
>;
export type CreateOrganizationMemberDto = z.infer<
  typeof CreateOrganizationMemberDto
>;
export type UpdateOrganizationMemberDto = z.infer<
  typeof UpdateOrganizationMemberDto
>;
