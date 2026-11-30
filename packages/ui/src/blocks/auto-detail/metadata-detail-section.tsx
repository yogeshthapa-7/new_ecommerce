"use client";

import { DetailDto } from "@lapsi/shared/models/base/base-dtos";
import { RecordStatusOptions } from "@lapsi/shared/types/record-status-options";
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import { StatusBadge } from "@lapsi/ui/blocks/chunks/status-badge";
import React from "react";

export function MetadataDetailSection<T extends DetailDto>({
  data,
  className,
}: {
  data: T;
  className?: string;
}): React.JSX.Element {
  const metadata = DetailDto.omit({
    id: true,
    updateKey: true,
    recordStatus: true,
  });
  return (
    <AutoDetailSection
      className={className}
      data={data}
      schema={metadata}
      title={
        <>
          Metadata
          <StatusBadge
            status={String(RecordStatusOptions[data?.recordStatus])}
          />
        </>
      }
      description="Changes and audits"
      columns={4}
      omitMetadata={false}
    />
  );
}
