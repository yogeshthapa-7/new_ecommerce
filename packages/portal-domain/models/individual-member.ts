import {
  CreateDto,
  DetailDto,
  ListDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

// Gender enum
export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}

// Education levels
export enum EducationLevel {
  BELOW_SLC = "BELOW_SLC",
  SLC_SEE = "SLC_SEE",
  PLUS_TWO = "PLUS_TWO",
  BACHELORS = "BACHELORS",
  MASTERS = "MASTERS",
  DOCTORATE = "DOCTORATE",
}

// Individual member specific fields
export const IndividualMemberFields = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100),
  fullNameLocalized: z
    .string()
    .min(2, "Full name in Nepali is required")
    .max(100),
  gender: z.nativeEnum(Gender),
  dateOfBirth: z.coerce.date(),
  citizenshipNumber: z
    .string()
    .min(5, "Citizenship number is required")
    .max(20),
  profession: z.string().max(100),
  educationLevel: z.nativeEnum(EducationLevel).optional(),
  emergencyContact: z.string().min(10).max(15),
  profilePicture: z.string().optional(),
});

// Individual Member DTOs
export const IndividualMemberDto = IndividualMemberFields.extend(
  DetailDto.shape
);

export const ListIndividualMemberDto = IndividualMemberFields.extend(
  ListDto.shape
);

export const CreateIndividualMemberDto = IndividualMemberFields.extend(
  CreateDto.shape
);

export const UpdateIndividualMemberDto = IndividualMemberFields.extend(
  UpdateDto.shape
);

// Export types
export type IndividualMemberDto = z.infer<typeof IndividualMemberDto>;
export type ListIndividualMemberDto = z.infer<typeof ListIndividualMemberDto>;
export type CreateIndividualMemberDto = z.infer<
  typeof CreateIndividualMemberDto
>;
export type UpdateIndividualMemberDto = z.infer<
  typeof UpdateIndividualMemberDto
>;
