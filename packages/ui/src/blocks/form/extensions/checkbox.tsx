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
import { Checkbox } from "@lapsi/ui/components/checkbox";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import type { CheckboxFormElementProps } from "@lapsi/ui/blocks/form/types";
import { cn } from "@lapsi/ui/lib/utils";

const CheckboxFormElement = React.memo(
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
    checkboxClassName,
    control,
    ...props
  }: CheckboxFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;

    return (
      <FormField
        control={fieldControl}
        name={name}
        render={({ field }) => (
          <FormItem
            className={cn(
              "flex flex-row items-start space-x-3 space-y-0",
              className
            )}
          >
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
                className={cn(checkboxClassName)}
                {...props}
              />
            </FormControl>
            <div className=" flex flex-col space-y-1 leading-none">
              {label && (
                <FormLabel className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {label}
                  {required && <span className="text-red-600 ml-1">*</span>}
                </FormLabel>
              )}
              {(description || helpText) && (
                <FormDescription>{description || helpText}</FormDescription>
              )}
              <FormMessage />
            </div>
          </FormItem>
        )}
      />
    );
  }
);

CheckboxFormElement.displayName = "CheckboxFormElement";

export { CheckboxFormElement };
export type { CheckboxFormElementProps };
// <FormMessage />
