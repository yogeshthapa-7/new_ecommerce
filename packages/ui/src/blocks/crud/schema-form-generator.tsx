"use client";

import { getFieldTypeFromSchema } from "@lapsi/ui/blocks/auto-detail/get-field-type-from-schema";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";
import React from "react";
import { z } from "zod";
import { AnyType } from "@lapsi/shared/types/any-type";

interface SchemaFormGeneratorProps<T extends z.ZodSchema> {
  schema: T;
  excludeFields?: string[];
  customFields?: Record<string, React.ComponentType<AnyType>>;
  layout?: "grid-1-col" | "grid-2-col" | "grid-3-col";
  className?: string;
  apiService?: AnyType; // For ServerSearch components
}

const getLayoutClasses = (layout: string) => {
  switch (layout) {
    case "grid-1-col":
      return "grid items-start grid-cols-1 gap-4";
    case "grid-2-col":
      return "grid items-start grid-cols-1 md:grid-cols-2 gap-4";
    case "grid-3-col":
      return "grid items-start grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4";
    default:
      return "grid items-start grid-cols-1 md:grid-cols-2 gap-4";
  }
};

export function SchemaFormGenerator<T extends z.ZodSchema>({
  schema,
  excludeFields = [],
  customFields = {},
  layout = "grid-2-col",
  className = "",
  apiService,
}: SchemaFormGeneratorProps<T>) {
  // Extract shape from schema
  const shape = (schema as AnyType).shape || (schema as AnyType)._def.shape();

  if (!shape) {
    console.warn("Schema shape not found:", schema);
    return null;
  }

  return (
    <div className={`${getLayoutClasses(layout)} ${className}`}>
      {Object.entries(shape).map(([fieldName, fieldSchema]: [string, AnyType]) => {
        if (excludeFields.includes(fieldName)) return null;

        // Use custom component if provided
        if (customFields[fieldName]) {
          const CustomComponent = customFields[fieldName];
          return <CustomComponent key={fieldName} name={fieldName} />;
        }

        // Render schema-driven field
        return renderSchemaField(fieldName, fieldSchema, apiService);
      })}
    </div>
  );
}

function renderSchemaField(
  fieldName: string,
  fieldSchema: AnyType,
  apiService?: AnyType
) {
  const fieldType = getFieldTypeFromSchema(fieldSchema);
  const meta = fieldSchema.meta?.() || {};
  const isRequired = !fieldSchema.isOptional?.();

  // Extract metadata for props
  const props = {
    name: fieldName,
    label: meta.label || fieldName,
    placeholder: meta.placeholder || `Enter ${meta.label || fieldName}`,
    required: meta.required || isRequired,
    className: "w-full",
  };
  // Return appropriate FormElement based on detected type
  switch (fieldType) {
    case "text":
      return <FormElement.Text key={fieldName} {...props} />;
    case "richtext":
      return <FormElement.RichText key={fieldName} {...props} />;

    case "textarea":
      return <FormElement.Textarea key={fieldName} {...props} />;

    case "email":
      return <FormElement.Text key={fieldName} {...props} type="email" />;

    case "url":
      return <FormElement.Text key={fieldName} {...props} type="url" />;

    case "image":
      return <FormElement.Text key={fieldName} {...props} type="url" />;

    case "file":
      return (
        <FormElement.FileUpload
          key={fieldName}
          {...props}
          accept={meta.accept}
          multiple={
            meta.maxFiles > 1 ||
            Array.isArray(fieldSchema._def?.typeName) ||
            fieldSchema._def?.typeName === "ZodArray"
          }
          maxFiles={meta.maxFiles || 5}
          allowedExtensions={meta.allowedExtensions}
          maxSize={meta.maxSize || 10 * 1024 * 1024} // 10MB default
        />
      );

    case "date":
      return <FormElement.Date key={fieldName} {...props} />;
    case "datetime":
      return <FormElement.Date key={fieldName} {...props} showTime />;

    case "number":
      return <FormElement.Number key={fieldName} {...props} />;

    case "color":
      return <FormElement.Color key={fieldName} {...props} />;

    case "checkbox":
    case "boolean":
      return <FormElement.Switch key={fieldName} {...props} />;

    case "foreignKey":
      // Check if we have ServerSearch metadata and apiService
      if (
        meta.endpoint &&
        meta.searchKey &&
        meta.displayKey &&
        meta.valueKey &&
        apiService
      ) {
        return (
          <FormElement.ServerSearch
            key={fieldName}
            {...props}
            endpoint={meta.endpoint}
            apiService={apiService}
            searchKey={meta.searchKey}
            displayKey={meta.displayKey}
            valueKey={meta.valueKey}
            placeholder={
              meta.placeholder || `Select ${meta.label || fieldName}`
            }
            searchPlaceholder={
              meta.searchPlaceholder || `Search ${meta.label || fieldName}...`
            }
          />
        );
      }
      // Fallback to text input if ServerSearch metadata is missing or no apiService
      return <FormElement.Text key={fieldName} {...props} />;

    case "select": {
      const selectOptions =
        meta.options?.map((opt: string) => ({
          label: opt.charAt(0).toUpperCase() + opt.slice(1),
          value: opt,
        })) || [];

      return (
        <FormElement.Select
          key={fieldName}
          {...props}
          options={selectOptions}
        />
      );
    }

    default:
      return <FormElement.Text key={fieldName} {...props} />;
  }
}
