"use client";

import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { useCurrentFeature } from "@lapsi/shared/stores/use-current-feature-store";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import DefaultActionDropdown from "@lapsi/ui/blocks/crud/default-action-dropdown";
import IndexTable from "@lapsi/ui/blocks/crud/index-table";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { Button } from "@lapsi/ui/components";
import { PlusIcon, RefreshCcwIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export function GenericEntityPage<
  ListT extends { id: number; updateKey: string },
>({ config }: { config: EntityConfig<ListT> }) {
  const pathName = usePathname();
  const { setCurrentFeature } = useCurrentFeature();

  useEffect(() => {
    setCurrentFeature({ featureName: config.meta.title, path: pathName });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.meta.title, pathName]);

  // Build table columns with actions
  const tableColumns: ExtendedColumnDef<ListT>[] = [
    ...config.tableConfig.columns,
    ...(config.permissions.update || config.permissions.delete
      ? ([
          {
            id: "actions" as const,
            title: "",
            type: "action" as const,
            cell: ({
              row,
            }: {
              row: {
                original: ListT & { id: number };
                // original: ListT & { id: number; title?: string; name?: string };
              };
            }) => {
              const item = row.original;
              const itemName = `${config.entityName} ${item.id}`;
              // const itemName = item.title || item.name || `${config.entityName} ${item.id}`;

              return (
                <DefaultActionDropdown
                  id={item.id}
                  apiName={config.apiName}
                  itemName={itemName}
                  pathName={pathName}
                  updateKey={item.updateKey}
                />
              );
            },
          },
        ] as ExtendedColumnDef<ListT>[])
      : []),
  ];

  return (
    <>
      <BreadcrumbSection />

      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {config.meta.title}
          </h2>
          <p className="text-muted-foreground">{config.meta.subtitle}</p>
        </div>
        <PrimaryIndexButtons displayName={config.meta.title} />
      </div>

      <IndexTable tableColumns={tableColumns} apiName={config.apiName} />
    </>
  );
}

type PrimaryIndexButtonsProps = {
  displayName: string;
};

export function PrimaryIndexButtons({ displayName }: PrimaryIndexButtonsProps) {
  // TODO: Implement refresh functionality
  const featureName = useCurrentFeature((state) => state.featureName);
  const featurePath = useCurrentFeature((state) => state.path);
  const router = useRouter();
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        className="space-x-1"
        title={`Refresh ${featureName}`}
        disabled
      >
        <RefreshCcwIcon size={18} />
      </Button>
      <Button
        className="space-x-1"
        onClick={() => router.push(featurePath + "/new")}
      >
        <span>Add {displayName}</span> <PlusIcon size={18} />
      </Button>
    </div>
  );
}
