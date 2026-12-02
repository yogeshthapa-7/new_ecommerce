import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const CentreFields = z.object({
  centreCode: z.string().min(1).max(50).meta({ label: "Centre Code" }),
  centreName: z.string().min(1).max(300).meta({ label: "Centre Name" }),
  order: z.coerce.number().int().min(0).meta({ label: "Order" }),
  slug: z.string().meta({ label: "Slug" }),
  slugLocalized: z.string().meta({ label: "Slug (Localized)" }),
  missionStatement: z.string().meta({ label: "Mission Statement" }),
  missionStatementLocalized: z
    .string()
    .meta({ label: "Mission Statement (Localized)" }),
  visionStatement: z.string().meta({ label: "Vision Statement" }),
  visionStatementLocalized: z
    .string()
    .meta({ label: "Vision Statement (Localized)" }),
  coreObjectives: z.string().meta({ label: "Core Objectives" }),
  coreObjectivesLocalized: z
    .string()
    .meta({ label: "Core Objectives (Localized)" }),
  coreValues: z.string().meta({ label: "Core Values" }),
  coreValuesLocalized: z.string().meta({ label: "Core Values (Localized)" }),
  socialMediaLinks: z.string().meta({ label: "Social Media Links" }),
});

//Export Zod objects for validations and parsings
export const CentreDto = CentreFields.extend(DetailDto.shape);

export const CreateCentreDto = CentreFields.extend(CreateDto.shape);
export const UpdateCentreDto = CentreFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type CentreDto = z.infer<typeof CentreDto>;
export type ListCentreDto = z.infer<typeof CentreDto>;
export type CreateCentreDto = z.infer<typeof CreateCentreDto>;
export type UpdateCentreDto = z.infer<typeof UpdateCentreDto>;

export const DefaultCentre: CentreDto = {
  centreCode: "",
  centreName: "",
  order: 0,
  slug: "",
  slugLocalized: "",
  missionStatement: "",
  missionStatementLocalized: "",
  visionStatement: "",
  visionStatementLocalized: "",
  coreObjectives: "",
  coreObjectivesLocalized: "",
  coreValues: "",
  coreValuesLocalized: "",
  socialMediaLinks: "",
  ...DefaultMetadata,
};