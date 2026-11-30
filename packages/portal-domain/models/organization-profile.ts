import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const OrganizationProfileFields = z.object({
  organizationName: z.string().min(1).max(200).meta({ label: "Organization Name" }),
  organizationNameLocalized: z.string().optional().meta({ label: "Organization Name (Localized)" }),
  slug: z.string().min(1).max(200).meta({ label: "Slug" }),
  slugLocalized: z.string().optional().meta({ label: "Slug (Localized)" }),
  missionStatement: z.string().optional().meta({ label: "Mission Statement", type: "textarea" }),
  missionStatementLocalized: z.string().optional().meta({ label: "Mission Statement (Localized)", type: "textarea" }),
  vissionStatement: z.string().optional().meta({ label: "Vision Statement", type: "textarea" }),
  vissionStatementLocalized: z.string().optional().meta({ label: "Vision Statement (Localized)", type: "textarea" }),
  coreObjectives: z.string().optional().meta({ label: "Core Objectives", type: "textarea" }),
  coreObjectivesLocalized: z.string().optional().meta({ label: "Core Objectives (Localized)", type: "textarea" }),
  coreValues: z.string().optional().meta({ label: "Core Values", type: "textarea" }),
  coreValuesLocalized: z.string().optional().meta({ label: "Core Values (Localized)", type: "textarea" }),
  socialMediaLinks: z.string().optional().meta({ label: "Social Media Links" }),
  establishedYear: z.coerce
    .number()
    .int()
    .min(1800)
    .max(new Date().getFullYear())
    .nullish()
    .meta({ label: "Established Year" }),
});

//Export Zod objects for validations and parsings
export const OrganizationProfileDto = OrganizationProfileFields.extend(DetailDto.shape);

export const CreateOrganizationProfileDto = OrganizationProfileFields.extend(CreateDto.shape);
export const UpdateOrganizationProfileDto = OrganizationProfileFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type OrganizationProfileDto = z.infer<typeof OrganizationProfileDto>;
export type ListOrganizationProfileDto = z.infer<typeof OrganizationProfileDto>;
export type CreateOrganizationProfileDto = z.infer<typeof CreateOrganizationProfileDto>;
export type UpdateOrganizationProfileDto = z.infer<typeof UpdateOrganizationProfileDto>;

export const DefaultOrganizationProfile: OrganizationProfileDto = {
  organizationName: "",
  slug: "",
  organizationNameLocalized: "",
  slugLocalized: "",
  missionStatement: "",
  missionStatementLocalized: "",
  vissionStatement: "",
  vissionStatementLocalized: "",
  coreObjectives: "",
  coreObjectivesLocalized: "",
  coreValues: "",
  coreValuesLocalized: "",
  socialMediaLinks: "",
  establishedYear: new Date().getFullYear(),
  ...DefaultMetadata,
};