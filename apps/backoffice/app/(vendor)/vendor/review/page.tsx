"use client";

import { ReviewDto } from "@lapsi/ecommerce-domain/models/review";
import IndexTable from "@lapsi/ui/blocks/crud/index-table";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";

const tableColumns: ExtendedColumnDef<ReviewDto>[] = [
  {
    id: "title",
    accessorKey: "title",
    title: "Review",
    placeholder: "Search Review",
    type: "text",
    enableColumnFilter: true,
    enableSorting: false,
    enableHiding: false,
  },
];
export default function Page() {
  return (
    <>
      <IndexTable apiName="review" tableColumns={tableColumns}></IndexTable>
    </>
  );
}
