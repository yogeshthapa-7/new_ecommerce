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
import { Input } from "@lapsi/ui/components/input";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import type { NumberFormElementProps } from "@lapsi/ui/blocks/form/types";

const NumberFormElement = React.memo(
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
    placeholder,
    min,
    max,
    step,
    precision,
    inputClassName,
    control,
    ...props
  }: NumberFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;

    // Handle precision formatting
    const handleBlur = React.useCallback(
      (event: React.FocusEvent<HTMLInputElement>) => {
        if (precision !== undefined && event.target.value) {
          const numValue = parseFloat(event.target.value);
          if (!isNaN(numValue)) {
            event.target.value = numValue.toFixed(precision);
          }
        }
      },
      [precision]
    );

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
              <Input
                type="number"
                placeholder={placeholder}
                disabled={disabled}
                min={min}
                max={max}
                step={step}
                className={cn(inputClassName)}
                {...field}
                onBlur={precision !== undefined ? handleBlur : field.onBlur}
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

NumberFormElement.displayName = "NumberFormElement";

export { NumberFormElement };
export type { NumberFormElementProps };
