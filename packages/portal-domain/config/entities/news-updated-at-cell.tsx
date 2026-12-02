"use client";

import { CellContext } from "@tanstack/react-table";

export function NewsUpdatedAtCell<TData>({
  cell,
}: CellContext<TData, unknown>) {
  const value = cell.getValue<unknown>();

  if (!value) {
    return null;
  }

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) {
    return <span>{String(value)}</span>;
  }

  const formatted = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return <span>{formatted}</span>;
}