"use client";

import * as React from "react";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@lapsi/ui/blocks/form/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
// import { Badge } from "@lapsi/ui/components/badge";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import { Loader2 } from "lucide-react";
import type { SelectFormElementProps, SelectOption } from "@lapsi/ui/blocks/form/types";

const SelectFormElement = React.memo(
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
    placeholder = "Select an option...",
    options,
    // multiple = false,
    // searchable = false,
    // clearable = false,
    loading = false,
    selectClassName,
    control,
    ...props
  }: SelectFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;

    // Group options by group property if exists
    const groupedOptions = React.useMemo(() => {
      const groups = new Map<string, SelectOption[]>();

      options.forEach((option) => {
        const groupName = option.group || "default";
        if (!groups.has(groupName)) {
          groups.set(groupName, []);
        }
        groups.get(groupName)!.push(option);
      });

      return groups;
    }, [options]);

    const renderSelectContent = () => {
      if (loading) {
        return (
          <div className="flex items-center justify-center py-6">
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            Loading...
          </div>
        );
      }

      if (options.length === 0) {
        return (
          <div className="py-6 text-center text-sm text-muted-foreground">
            No options available
          </div>
        );
      }

      return Array.from(groupedOptions.entries()).map(
        ([groupName, groupOptions]) => (
          <React.Fragment key={groupName}>
            {groupName !== "default" && groupedOptions.size > 1 && (
              <div className="px-2 py-1 text-xs font-medium text-muted-foreground border-b">
                {groupName}
              </div>
            )}
            {groupOptions.map((option) => (
              <SelectItem
                key={`${option.value}`}
                value={String(option.value)}
                disabled={option.disabled}
              >
                <div className="flex items-center justify-between w-full">
                  <span>{option.label}</span>
                  {option.description && (
                    <span className="text-xs text-muted-foreground ml-2">
                      {option.description}
                    </span>
                  )}
                </div>
              </SelectItem>
            ))}
          </React.Fragment>
        )
      );
    };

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
              <Select
                onValueChange={field.onChange}
                value={field.value}
                disabled={disabled || loading}
              >
                <SelectTrigger className={cn(selectClassName)}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>{renderSelectContent()}</SelectContent>
              </Select>
            </FormControl>
            {helpText && <FormDescription>{helpText}</FormDescription>}
            <FormMessage />
          </FormItem>
        )}
        {...props}
      />
    );
  }
);

SelectFormElement.displayName = "SelectFormElement";

export { SelectFormElement };
export type { SelectFormElementProps, SelectOption };
