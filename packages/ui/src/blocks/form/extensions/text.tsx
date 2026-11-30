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
import type { TextFormElementProps } from "@lapsi/ui/blocks/form/types";

const TextFormElement = React.memo(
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
    maxLength,
    minLength,
    type = "text",
    autoComplete,
    inputClassName,
    control,
    ...props
  }: TextFormElementProps<TFieldValues, TName>) => {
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
              <Input
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                maxLength={maxLength}
                minLength={minLength}
                autoComplete={autoComplete}
                className={cn(inputClassName)}
                {...field}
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

TextFormElement.displayName = "TextFormElement";

export { TextFormElement };
export type { TextFormElementProps };
