"use client";
import DefaultActionDropdown from "@lapsi/ui/blocks/crud/default-action-dropdown";
import IndexTable from "@lapsi/ui/blocks/crud/index-table";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";

import { CustomUserListDto } from "@lapsi/ecommerce-domain/models/custom-user";
import AddButton from "@lapsi/ui/components/buttons/add-button";
import Link from "next/link";
import { usePathname } from "next/navigation";
const apiName = "CustomUser";

export default function Page() {
  const pathname = usePathname();
  const tableColumns: ExtendedColumnDef<CustomUserListDto>[] = [
    {
      id: "name",
      accessorKey: "firstName",
      title: "Name",
      placeholder: "Search Name...",
      type: "text",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
      linkUrl: `/admin/user`,
    },
    {
      id: "phone",
      accessorKey: "mobileNumber",
      title: "Phone",
      placeholder: "Search Phone...",
      type: "text",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "contactEmail",
      accessorKey: "emailAddress",
      title: "Email",
      type: "text",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
    },

    {
      id: "actions",
      title: "",
      type: "action",
      cell: ({ row }) => {
        const item = row.original;
        const id = row.original.id;
        return (
          <DefaultActionDropdown
            id={id}
            apiName={apiName}
            itemName={item.firstName}
            pathName={pathname}
            updateKey={item.updateKey}
          />
        );
      },
    },
  ];

  return (
    <div>
      <BreadcrumbSection />
      <div className="flex flex-1 flex-wrap items-center gap-2 justify-end ">
        <Link href="/admin/user/new-user">
          <AddButton />
        </Link>
      </div>
      <IndexTable tableColumns={tableColumns} apiName={apiName}></IndexTable>
    </div>
  );
}
