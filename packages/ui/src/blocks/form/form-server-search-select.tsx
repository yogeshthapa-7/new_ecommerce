"use client";

import * as React from "react";
import { useFormContext, Controller } from "react-hook-form";
import {
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@lapsi/ui/blocks/form/form";
import {
  ServerSearchSelect,
  ServerSearchSelectProps,
} from "@lapsi/ui/blocks/form/server-search-select";
import { cn } from "@lapsi/ui/lib/utils";

export interface FormServerSearchSelectProps
  extends Omit<ServerSearchSelectProps, "value" | "onValueChange"> {
  name: string;
  label?: string;
  description?: string;
  required?: boolean;
  className?: string;
}

export function FormServerSearchSelect({
  name,
  label,
  description,
  required = false,
  className,
  ...props
}: Readonly<FormServerSearchSelectProps>) {
  const form = useFormContext();

  if (!form) {
    throw new Error(
      "FormServerSearchSelect must be used within a Form component"
    );
  }

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label && (
            <FormLabel
              className={cn(
                required &&
                  "after:content-['*'] after:ml-0.5 after:text-red-500"
              )}
            >
              {label}
            </FormLabel>
          )}
          <FormControl>
            <ServerSearchSelect
              {...props}
              value={field.value}
              onValueChange={field.onChange}
              error={fieldState.error?.message}
              disabled={props.disabled || form.formState.isSubmitting}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default FormServerSearchSelect;
