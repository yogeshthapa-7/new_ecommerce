// useColumns.ts
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import { OrderStatus } from "@lapsi/shared/types/order-status-options";
import { RecordStatusOptions } from "@lapsi/shared/types/record-status-options";
import { DataTableColumnHeader } from "@lapsi/ui/blocks/data-table/data-table-column-header";
import { Badge } from "@lapsi/ui/components/badge";
import {
  AccessorKeyColumnDef,
  CellContext,
  Column,
  ColumnDef,
  ColumnDefTemplate,
  ColumnMeta,
  createColumnHelper,
  DisplayColumnDef
} from "@tanstack/react-table";
import {
  Archive,
  CalendarIcon,
  CheckCircle,
  FileEdit,
  Hourglass,
  PauseCircle,
  Text,
  Trash2,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { JSX, useMemo } from "react";

const IconMapForStatus = {
  [-1]: <FileEdit />,
  [0]: <Hourglass className="text-yellow-500" />,
  [1]: <CheckCircle className="text-green-500" />,
  [2]: <PauseCircle className="text-yellow-500" />,
  [3]: <Trash2 className="text-red-500" />,
  [4]: <Archive className="text-gray-500" />,
};

const IconMapForOrderStatus: Record<OrderStatus, JSX.Element> = {
  [OrderStatus.Pending]: <PauseCircle className="text-yellow-500" />,
  [OrderStatus.Processing]: <Hourglass className="text-yellow-500" />,
  [OrderStatus.Shipped]: <Hourglass className="text-yellow-500" />,
  [OrderStatus.Canceled]: <Trash2 className="text-red-500" />,
  [OrderStatus.Delivered]: <CheckCircle className="text-green-500" />,
};

export function useColumns<TData>(
  configs: ExtendedColumnDef<TData>[]
): ColumnDef<TData, AnyType>[] {
  const columnHelper = createColumnHelper<TData>();
  return useMemo(() => {
    return configs.map((config) => {
      const {
        title,
        accessorKey,
        meta: inputMeta,
        cell: inputCell,
        ...rest
      } = config;

      // Prepares cell display
      const cell = inputCell ?? RenderCell(config);
      // Prepares meta config
      const meta: ColumnMeta<TData, AnyType> | undefined =
        inputMeta ?? RenderMeta(config);

      const columnDef: DisplayColumnDef<TData> = {
        ...rest,
        header:
          rest.header ||
          (({ column }: { column: Column<TData, unknown> }) => (
            <DataTableColumnHeader column={column} title={title} />
          )),
        meta,
        cell,
        id: rest.id || String(accessorKey),
      };
      if (accessorKey) {
        return columnHelper.accessor(
          accessorKey,
          columnDef
        ) as AccessorKeyColumnDef<TData>;
      } else {
        return columnHelper.display(columnDef) as AccessorKeyColumnDef<TData>;
      }
    });
  }, [configs, columnHelper]);
}

const RenderMeta = <TData = AnyType,>(
  config: ExtendedColumnDef<TData>
): ColumnMeta<TData, AnyType> | undefined => {
  const { title, placeholder, type } = config;
  switch (config.type) {
    case "recordStatus":
      return {
        label: title,
        placeholder: placeholder ?? `Input ${title}`,
        variant: "multiSelect",
        icon: Text,
        options: [
          {
            label: "Active",
            value: String(RecordStatusOptions.Active),
            icon: CheckCircle,
          },
          // {
          //   label: "Inactive",
          //   value: String(RecordStatusOptions.Inactive),
          //   icon: XCircle,
          // },
          {
            label: "Pending",
            value: String(RecordStatusOptions.Pending),
            icon: XCircle,
          },
          {
            label: "Deleted",
            value: String(RecordStatusOptions.Deleted),
            icon: XCircle,
          },
        ],
      };
    case "orderStatus":
      return {
        label: title,
        placeholder: placeholder ?? `Input ${title}`,
        variant: "multiSelect",
        icon: Text,
        options: [
          {
            label: "Pending",
            value: String(OrderStatus.Pending),
            icon: PauseCircle,
          },
          {
            label: "Processing",
            value: String(OrderStatus.Processing),
            icon: Hourglass,
          },
          {
            label: "Shipped",
            value: String(OrderStatus.Shipped),
            icon: Hourglass,
          },
          {
            label: "Delivered",
            value: String(OrderStatus.Delivered),
            icon: CheckCircle,
          },
          {
            label: "Canceled",
            value: String(OrderStatus.Canceled),
            icon: Trash2,
          },
        ],
      };
    case "date":
      return {
        label: title,
        variant: "date",
        icon: CalendarIcon,
      };
    case "dateRange":
      return {
        label: title,
        variant: "dateRange",
        icon: CalendarIcon,
      };
    case "action":
      return undefined;
    default:
      return {
        label: title,
        placeholder: placeholder ?? `Input ${title}`,
        variant:
          type == "action" || type == "recordStatus" || type == "orderStatus"
            ? undefined
            : type,
        icon: Text,
      };
  }
};

const RenderCell = <TData = AnyType,>(
  config: ExtendedColumnDef<TData>
): ColumnDefTemplate<CellContext<TData, unknown>> | undefined => {
  const { type } = config;
  switch (type) {
    case "recordStatus": {
      const RecordStatusCell = ({ cell }: CellContext<TData, unknown>) => {
        const status = cell.getValue<RecordStatusOptions>();
        const Icon = IconMapForStatus[status];

        return (
          <Badge variant="outline" className="capitalize">
           {Icon} {RecordStatusOptions[status]} </Badge>
        );
      };
      RecordStatusCell.displayName = "RecordStatusCell";
      return RecordStatusCell;
    }

    case "orderStatus": {
      const OrderStatusCell = ({ cell }: CellContext<TData, unknown>) => {
        const orderStatus = cell.getValue<OrderStatus>();
        const Icon = IconMapForOrderStatus[orderStatus];

        return (
          <Badge variant="outline" className="capitalize">
            {Icon}
            {OrderStatus[orderStatus]}
          </Badge>
        );
      };
      OrderStatusCell.displayName = "OrderStatusCell";
      return OrderStatusCell;
    }

    default: {
      const DefaultCell = ({ cell, row }: CellContext<TData, unknown>) => (
        <div className="max-w-[21.25rem] truncate font-medium">
          {config.linkUrl && (
            <Link
              href={`${config.linkUrl}/${row.id}`}
              className="hover:underline"
            >
              {cell.getValue<AnyType>()}
            </Link>
          )}
          {!config.linkUrl && cell.getValue<AnyType>()}
        </div>
      );
      DefaultCell.displayName = "DefaultCell";
      return DefaultCell;
    }
  }
};
