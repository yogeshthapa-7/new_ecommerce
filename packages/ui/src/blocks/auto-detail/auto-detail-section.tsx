import { DetailDto } from "@lapsi/shared/models/base/base-dtos";
import { AnyType } from "@lapsi/shared/types/any-type";
import { DetailSchemaField } from "@lapsi/ui/blocks/auto-detail/detail-schema-field";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import { Check, Copy } from "lucide-react";
import React from "react";
import { ZodObject } from "zod";

type AutoDetailPageProps<T extends Record<string, AnyType>> = {
  data: T;
  schema: ZodObject<AnyType>;
  title?: string | React.ReactElement;
  description?: string;
  className?: string;
  showSeparators?: boolean;
  columns?: number;
  primarySection?: boolean;
  actions?: React.ReactElement[];
  omitMetadata?: boolean;
};

// Main Auto Detail Page Component
export function AutoDetailSection<T extends Record<string, AnyType>>({
  data,
  schema,
  title,
  description,
  className,
  showSeparators = false,
  columns = 1,
  primarySection,
  actions,
  omitMetadata = true,
}: AutoDetailPageProps<T>): React.JSX.Element {
  const [copiedField, setCopiedField] = React.useState<string>("");
  if (omitMetadata)
    schema = schema.extend(DetailDto.shape).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      updateKey: true,
      createdBy: true,
      updatedBy: true,
      recordStatus: true,
    });

  const copyToClipboard = async (text: string, fieldName?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      if (fieldName) setCopiedField(fieldName);
      setTimeout(() => setCopiedField(""), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
  const fields = Object.entries(schema.shape);

  const gridClass =
    columns > 1
      ? `grid grid-cols-1 md:grid-cols-${columns} gap-4`
      : "space-y-4";

  const cardHeader = primarySection ? (
    <CardHeader className="sticky top-0 z-40 bg-card">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-semibold ">{title}</h1>
        </div>
        <div className="flex items-center space-x-3">
          {actions}
          {/* <button className="p-2 rounded-lg hover:bg-secondary">
            <Share2 className="w-5 h-5" />
          </button> */}
        </div>
      </div>
    </CardHeader>
  ) : (
    <CardHeader>
      {title && (
        <CardTitle className="flex items-center justify-between">
          {title}
        </CardTitle>
      )}
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </CardHeader>
  );

  return (
    <Card className={className}>
      {cardHeader}

      <CardContent>
        <div className={gridClass}>
          {fields.map(([key, fieldSchema], index) => (
            <div key={key} className="relative group">
              <DetailSchemaField
                label={key}
                value={data?.[key]}
                fieldSchema={fieldSchema}
              />

              {/* Copy button for text fields */}
              {typeof data[key] === "string" && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => copyToClipboard(data[key], key)}
                >
                  {copiedField === key ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              )}

              {showSeparators && index < fields.length - 1 && (
                <Separator className="mt-4" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
