"use client";
import { FilterParams, PaginatedRequest } from "@lapsi/shared/api/client";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useDataTable } from "@lapsi/shared/hooks/use-data-table";
import { DataTable } from "@lapsi/ui/blocks/data-table/data-table";
import { DataTableToolbar } from "@lapsi/ui/blocks/data-table/data-table-toolbar";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import { useColumns } from "@lapsi/ui/hooks/use-columns";
import { Row } from "@tanstack/react-table";
import { useSearchParams } from "next/navigation";
import { parseAsArrayOf, parseAsString, useQueryStates } from "nuqs";
import { useEffect, useState } from "react";

export type IndexTableProps<T extends { id: number }> = {
  tableColumns: ExtendedColumnDef<T>[];
  apiName: string;
  getRowId?: (originalRow: T, index: number, parent?: Row<T>) => string;
};

export default function IndexTable<T extends { id: number }>({
  tableColumns,
  apiName,
  getRowId,
}: Readonly<IndexTableProps<T>>) {
  const { useGetPaginatedList } = useApiService(apiName);
  const [pagination, setPagination] = useState<PaginatedRequest>({
    page: 1,
    pageSize: 10,
    filters: [],
  });
  const listService = useGetPaginatedList<T>(pagination);

  const columns = useColumns<T>(tableColumns);
  const params = useSearchParams();

  //initial - enable state for filters
  const filterStates = tableColumns
    .filter((x) => x.enableColumnFilter && x.accessorKey)
    .map((item) => {
      if (item.id === "recordStatus") {
        return [
          String(item.id),
          parseAsArrayOf(parseAsString, ",").withDefault(["1", "0"]), // Shows pending + active only
        ];
      }
      return [[String(item.id)], parseAsString.withDefault("")];
    });
  const [filterValues] = useQueryStates(Object.fromEntries(filterStates));
  console.log("filterValues", filterValues);
  //sorting and searching implementation
  useEffect(() => {
    const sort = params.get("sort");
    let sortParams:
      | { sortBy: string; sortDirection: "asc" | "desc" }
      | undefined = undefined;
    if (sort) {
      try {
        const sortData = JSON.parse(sort);
        if (sortData && sortData.length > 0) {
          sortParams = {
            sortBy: String(sortData[0].id),
            sortDirection: sortData[0].desc ? "desc" : "asc",
          };
        }
      } catch (e) {
        console.warn("Error parsing sort params:", e);
      }
    }
    const filters: FilterParams[] = [];
    for (const key in filterValues) {
      if (Object.hasOwn(filterValues, key)) {
        const element = filterValues[key];
        if (element) filters.push({ key: key, value: element });
      }
    }
    setPagination({
      page: Number(params.get("page")) || 1,
      pageSize: Number(params.get("perPage")) || 10,
      filters: filters,
      filterData: JSON.stringify(filters),
      ...sortParams,
    });
  }, [filterValues, params]);

  const { table } = useDataTable({
    data: listService.data?.data || [],
    columns,
    pageCount:
      Math.ceil(
        (listService.data?.pagination?.totalCount || 0) /
          (listService.data?.pagination?.pageSize || 10)
      ) || 1,
    initialState: {
      columnPinning: { right: ["actions"] },
    },
    getRowId: (row, index, parent) =>
      getRowId ? getRowId(row, index, parent) : String(row.id),
  });

  return (
    <div className="pt-4">
      <DataTable table={table}>
        <DataTableToolbar table={table} />
      </DataTable>
    </div>
  );
}
