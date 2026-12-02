import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreateMemberDto,
  ListMemberDto,
  MemberDto,
  UpdateMemberDto,
} from "../../models/member";

// Member table columns
export const memberColumns: ExtendedColumnDef<ListMemberDto>[] = [
  {
    id: "email",
    accessorKey: "email",
    title: "Email",
    placeholder: "Search Members",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/member/",
  },
  {
    id: "contactNumber",
    accessorKey: "contactNumber",
    title: "Contact Number",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "address",
    accessorKey: "address",
    title: "Address",
    type: "text",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "recordStatus",

    accessorKey: "recordStatus",
    title: "Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// Member entity configurations
export const memberConfig = {
  admin: {
    entityName: "member",
    apiName: "Member",
    meta: {
      title: "Members",
      titleSecondary: "Member",
      subtitle: "Manage organization members and their information",
    },
    schemas: {
      list: MemberDto,
      create: CreateMemberDto,
      update: UpdateMemberDto,
      detail: MemberDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: memberColumns,
      searchPlaceholder: "Search members...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      excludeFields: ["password"], // Hide password in edit forms
      defaultValues: {
        email: "",
        password: "",
        confirmPassword: "",
        districtId: 0,
        address: "",
        contactNumber: "",
        termsAccepted: false,
        newsLetterSubscription: false,
      },
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate email format
        if (data.email && !data.email.includes("@")) {
          throw new Error("Please enter a valid email address");
        }
        return data;
      },
    },
  } as EntityConfig<ListMemberDto>,
};
