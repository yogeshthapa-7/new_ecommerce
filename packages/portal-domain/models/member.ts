import {
  CreateDto,
  DetailDto,
  ListDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";
import {
  CreateIndividualMemberDto,
  IndividualMemberDto,
  ListIndividualMemberDto,
  UpdateIndividualMemberDto,
} from "./individual-member";
import {
  CreateOrganizationMemberDto,
  ListOrganizationMemberDto,
  OrganizationMemberDto,
  UpdateOrganizationMemberDto,
} from "./organization-member";

// Core member fields that match the C# POCO
export const MemberFields = z.object({
  email: z.string().email("Please enter a valid email address").max(255),
  name: z.string().min(1),
  password: z.string().min(1, "Password is required"),
  districtId: z.coerce.number().int().positive("District is required"),
  address: z.string().min(1, "Address is required"),
  contactNumber: z.string().min(1, "Contact number is required"),
  termsAccepted: z.boolean().default(false),
  newsLetterSubscription: z.boolean().default(false),
});

// Create member fields with confirm password and validation
export const CreateMemberFields = MemberFields.extend({
  confirmPassword: z.string().min(1, "Confirm password is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Member DTOs
export const MemberDto = MemberFields.safeExtend(DetailDto.shape).safeExtend({
  organizationMember: z.lazy(() => OrganizationMemberDto).optional(),
  individualMember: z.lazy(() => IndividualMemberDto).optional(),
});

export const ListMemberDto = MemberFields.safeExtend(ListDto.shape).safeExtend({
  individualMember: z.lazy(() => ListIndividualMemberDto).optional(),
  organizationMember: z.lazy(() => ListOrganizationMemberDto).optional(),
});

export const CreateMemberDto = CreateMemberFields.safeExtend(CreateDto.shape)
  .safeExtend({
    individualMember: z.lazy(() => CreateIndividualMemberDto).optional(),
    organizationMember: z.lazy(() => CreateOrganizationMemberDto).optional(),
  })
  .refine(
    (data) => {
      // Either individual or organization member must be provided, but not both
      const hasIndividual = data.individualMember !== undefined;
      const hasOrganization = data.organizationMember !== undefined;

      if (!hasIndividual && !hasOrganization) {
        return false;
      }

      if (hasIndividual && hasOrganization) {
        return false;
      }

      return true;
    },
    {
      message:
        "You must provide either Individual Member or Organization Member, not both.",
      path: ["individualMember"],
    }
  );

export const UpdateMemberDto = MemberFields.extend(UpdateDto.shape)
  .extend({
    individualMember: z.lazy(() => UpdateIndividualMemberDto).optional(),
    organizationMember: z.lazy(() => UpdateOrganizationMemberDto).optional(),
  })
  .refine(
    (data) => {
      // Either individual or organization member must be provided, but not both
      const hasIndividual = data.individualMember !== undefined;
      const hasOrganization = data.organizationMember !== undefined;

      if (!hasIndividual && !hasOrganization) {
        return false;
      }

      if (hasIndividual && hasOrganization) {
        return false;
      }

      return true;
    },
    {
      message:
        "You must provide either Individual Member or Organization Member, not both.",
      path: ["individualMember"],
    }
  );

// Export types
export type MemberDto = z.infer<typeof MemberDto>;
export type ListMemberDto = z.infer<typeof ListMemberDto>;
export type CreateMemberDto = z.infer<typeof CreateMemberDto>;
export type UpdateMemberDto = z.infer<typeof UpdateMemberDto>;
