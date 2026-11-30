import type { CSSProperties } from "react";
import { AnyType } from "@lapsi/shared/types/any-type";

export interface DataTableConfig {
  enablePagination: boolean;
  enableSorting: boolean;
  enableFiltering: boolean;
  enableRowSelection: boolean;
  enableColumnResizing: boolean;
  enableColumnOrdering: boolean;
  enableColumnPinning: boolean;
}

export const defaultDataTableConfig: DataTableConfig = {
  enablePagination: true,
  enableSorting: true,
  enableFiltering: true,
  enableRowSelection: true,
  enableColumnResizing: false,
  enableColumnOrdering: false,
  enableColumnPinning: true,
};

export function getCommonPinningStyles(
  isPinned: string | false,
  isLastLeftPinnedColumn?: boolean,
  isFirstRightPinnedColumn?: boolean
): CSSProperties {
  const isLeft = isPinned === "left";
  const isRight = isPinned === "right";

  return {
    boxShadow: isLastLeftPinnedColumn
      ? "-4px 0 4px -4px hsl(var(--border)) inset"
      : isFirstRightPinnedColumn
      ? "4px 0 4px -4px hsl(var(--border)) inset"
      : undefined,
    left: isLeft ? 0 : undefined,
    right: isRight ? 0 : undefined,
    opacity: isPinned ? 0.97 : 1,
    position: isPinned ? "sticky" : "relative",
    background: isPinned ? "hsl(var(--background))" : undefined,
    zIndex: isPinned ? 1 : 0,
  };
}

export function getPinnedColumnZIndex(column: AnyType): number {
  if (column.getIsPinned() === "left") return 2;
  if (column.getIsPinned() === "right") return 2;
  return 1;
}