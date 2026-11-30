"use client";

import { OrderDetailPerVendorDto } from "@lapsi/ecommerce-domain/models/vendor-order";
import IndexTable from "@lapsi/ui/blocks/crud/index-table";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import { usePathname } from "next/navigation";
export default function Page() {
  const pathName = usePathname();
  const tableColumns: ExtendedColumnDef<OrderDetailPerVendorDto>[] = [
    {
      id: "productName",
      accessorKey: "productName",
      title: "Product Name",
      type: "text",
      enableColumnFilter: true,
      enableSorting: false,
      enableHiding: true,
      linkUrl: "/vendor/vendorOrders",
    },
    {
      id: "customerName",
      accessorKey: "customerName",
      title: "Customer Name",
      type: "text",
      enableColumnFilter: true,
      enableSorting: false,
      enableHiding: true,
    },
    {
      id: "address",
      accessorKey: "address",
      title: "Address",
      type: "text",
      enableColumnFilter: false,
      enableSorting: false,
      enableHiding: true,
    },
    {
      id: "quantity",
      accessorKey: "quantity",
      title: "Quantity",
      type: "text",
      enableColumnFilter: false,
      enableSorting: false,
      enableHiding: true,
    },
    {
      id: "pricePerUnit",
      accessorKey: "pricePerUnit",
      title: "Price",
      type: "text",
      enableColumnFilter: false,
      enableSorting: false,
      enableHiding: true,
    },
    {
      id: "actions",
      title: "",
      type: "action",
      size: 32,
    },
  ];

  return (
    <>
      <BreadcrumbSection />
      <IndexTable
        tableColumns={tableColumns}
        apiName="order/GetOrderDetailPerVendor"
        getRowId={(row) => String(row.orderId)}
      ></IndexTable>
    </>
  );
}
