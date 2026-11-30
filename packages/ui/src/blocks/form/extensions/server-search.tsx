"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@lapsi/ui/blocks/form/form";
import { Skeleton } from "@lapsi/ui/components/skeleton";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import type { ServerSearchFormElementProps } from "@lapsi/ui/blocks/form/types";

// Dynamic import for ServerSearchSelect with loading fallback
const ServerSearchSelect = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/server-search-select").then((mod) => ({
      default: mod.ServerSearchSelect,
    })),
  {
    loading: () => (
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-10 w-full" />
      </div>
    ),
    ssr: false,
  }
);

const ServerSearchFormElement = React.memo(
  <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  >({
    name,
    label,
    required = false,
    helpText,
    className,
    disabled = false,
    endpoint,
    apiService,
    searchKey = "name",
    displayKey = "name",
    valueKey = "id",
    placeholder = "Search and select...",
    searchPlaceholder = "Search...",
    multiple = false,
    preselectedItems = [],
    fetchSelectedItems = false,
    enableSearch = true,
    searchClassName,
    control,
    ...props
  }: ServerSearchFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;

    return (
      <FormField
        control={fieldControl}
        name={name}
        render={({ field }) => (
          <FormItem className={className}>
            {label && (
              <FormLabel>
                {label}
                {required && <span className="text-red-600 ml-1">*</span>}
              </FormLabel>
            )}
            <FormControl>
              <ServerSearchSelect
                value={field.value}
                onValueChange={field.onChange}
                endpoint={endpoint}
                apiService={apiService}
                searchKey={searchKey}
                displayKey={displayKey}
                valueKey={valueKey}
                placeholder={placeholder}
                searchPlaceholder={searchPlaceholder}
                multiple={multiple}
                preselectedItems={preselectedItems}
                fetchSelectedItems={fetchSelectedItems}
                enableSearch={enableSearch}
                disabled={disabled}
                className={cn(searchClassName)}
                {...props}
              />
            </FormControl>
            {helpText && <FormDescription>{helpText}</FormDescription>}
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }
);

ServerSearchFormElement.displayName = "ServerSearchFormElement";

export { ServerSearchFormElement };
export type { ServerSearchFormElementProps };
