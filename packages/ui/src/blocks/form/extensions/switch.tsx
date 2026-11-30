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
import { Switch } from "@lapsi/ui/components/switch";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import type { SwitchFormElementProps } from "@lapsi/ui/blocks/form/types";

const SwitchFormElement = React.memo(
  <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  >({
    name,
    label,
    required = false,
    helpText,
    description,
    className,
    disabled = false,
    switchClassName,
    control,
    ...props
  }: SwitchFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;

    return (
      <FormField
        control={fieldControl}
        name={name}
        render={({ field }) => (
          <FormItem
            className={cn(
              "flex flex-row items-center justify-between rounded-lg border p-4",
              className
            )}
          >
            <div className="space-y-0.5">
              {label && (
                <FormLabel className="text-base">
                  {label}
                  {required && <span className="text-red-600 ml-1">*</span>}
                </FormLabel>
              )}
              {(description || helpText) && (
                <FormDescription>{description || helpText}</FormDescription>
              )}
            </div>
            <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
                className={cn(switchClassName)}
                {...props}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }
);

SwitchFormElement.displayName = "SwitchFormElement";

export { SwitchFormElement };
export type { SwitchFormElementProps };
