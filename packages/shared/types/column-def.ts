import { ColumnDef, DeepKeys } from "@tanstack/react-table";

export type ExtendedColumnDef<TData> = ColumnDef<TData> & {
  title: string;
  accessorKey?: DeepKeys<TData>;
  type:
    | "number"
    | "boolean"
    | "text"
    | "range"
    | "date"
    | "dateRange"
    | "select"
    | "multiSelect"
    | "recordStatus"
    | "foreignKey"
    | "action"
    | "orderStatus"
    | undefined;
  placeholder?: string;
  linkUrl?: string; //used to provide clickable link to view details
};
