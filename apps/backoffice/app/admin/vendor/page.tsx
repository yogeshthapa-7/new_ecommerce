"use client";
import { VendorListDto } from "@lapsi/ecommerce-domain/models/vendor";
import DefaultActionDropdown from "@lapsi/ui/blocks/crud/default-action-dropdown";
import IndexTable from "@lapsi/ui/blocks/crud/index-table";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import ApproveButton from "@lapsi/ui/components/buttons/approve-button";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
// import { CreateAction } from "./create-action";
import Link from "next/link";
import { usePathname } from "next/navigation";
const apiName = "Vendor";

export default function Page() {
  const pathName = usePathname();
  const tableColumns: ExtendedColumnDef<VendorListDto>[] = [
    {
      id: "name",
      accessorKey: "name",
      title: " Name",
      placeholder: "Search Store Name...",
      type: "text",
      enableColumnFilter: true,
      enableSorting: true,
      enableHiding: true,
      linkUrl: "/admin/vendor",
    },
    {
      id: "contactPhone",
      accessorKey: "contactPhone",
      title: "Contact Number",
      type: "text",
      enableColumnFilter: false,
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "contactEmail",
      accessorKey: "contactEmail",
      title: "Contact Email",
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
    {
      id: "actions",
      title: "",
      type: "action",
      cell: ({ row }) => {
        const item = row.original;
        const id = item.id;
        return (
          <DefaultActionDropdown
            id={id}
            apiName={apiName}
            itemName={item.name}
            pathName={pathName}
            updateKey={item.updateKey}
          />
        );
      },
      size: 32,
    },
  ];

  return (
    <>
      <BreadcrumbSection />
      <div className="flex flex-1 flex-wrap items-center gap-2 justify-end">
        {/* <CreateAction /> */}
      </div>
      <div className="flex flex-1 flex-wrap items-center gap-2 justify-end">
        <Link href="/admin/vendor/create">
          <ApproveButton />
        </Link>
      </div>
      <IndexTable tableColumns={tableColumns} apiName={apiName}></IndexTable>
    </>
  );
}
