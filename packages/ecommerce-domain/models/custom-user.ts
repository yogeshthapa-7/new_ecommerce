import { CreateDto, DetailDto, UpdateDto } from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

export const UserFields = z.object({
  firstName: z.string().min(1, { message: "First Name is required" }).max(250).meta({
    label: "First Name",
    placeholder: "Enter your first name",
    required: true,
  }),
  lastName: z.string().max(250).nullish().meta({
    label: "Last Name",
    placeholder: "Enter your last name"
  }),
  emailAddress: z.string().email().max(250).meta({
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    required: true,
  }),
  mobileNumber: z.string().max(20).nullish().meta({
    label: "Mobile Number",
    placeholder: "Enter your mobile number"
  }),
  userGroupId: z.coerce.number().int().meta({
    type: "foreignKey",
    table: "UserGroup",
    label: "User Group",
    endpoint: "user-group",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
    required: true,
  }),
  vendorId: z.coerce.number().int().nullish().meta({
    type: "foreignKey",
    table: "Vendor",
    label: "Vendor",
    endpoint: "vendor",
    searchKey: "name",
    displayKey: "name",
    valueKey: "id",
  }),
  password: z.string().min(6).max(100).nullish().meta({
    label: "Password",
    type: "password",
    placeholder: "Enter password (min 6 characters)",
  }),
  profileImage: z.string().nullish().meta({
    label: "Profile Image",
    type: "file",
  }),
  isActive: z.boolean().default(true).meta({
    label: "Active",
    type: "checkbox",
  }),
})

//Export Zod objects for validations and parsings
export const CustomUserDto = UserFields.extend(DetailDto.shape).extend({
  userGroupName: z.string().meta({ label: "User Group Name" }),
  vendorName: z.string().nullish().meta({ label: "Vendor Name" }),
});

export const CreateCustomUserDto = UserFields.extend(CreateDto.shape).omit({
  profileImage: true,
});

export const UpdateCustomUserDto = UserFields.extend(UpdateDto.shape).omit({
  password: true,
});

//Export types here to use for Generics<T>
export type CustomUserDto = z.infer<typeof CustomUserDto>;
export type CustomUserListDto = z.infer<typeof CustomUserDto>;
export type CreateCustomUserDto = z.infer<typeof CreateCustomUserDto>;
export type UpdateCustomUserDto = z.infer<typeof UpdateCustomUserDto>;