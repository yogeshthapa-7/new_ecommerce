"use client";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@lapsi/ui/blocks/form/form";
import { Input } from "@lapsi/ui/components/input";
import { cn } from "@lapsi/ui/lib/utils";
import * as React from "react";
import {
  useFormContext,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

export interface ColorFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "type"> {
  name: TName;
  label?: string;
  required?: boolean;
  helpText?: string;
  className?: string;
  disabled?: boolean;
  placeholder?: string;
  inputClassName?: string;
  control?: Control<TFieldValues>;
  defaultValue?: string;
}

const ColorFormElement = React.memo(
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
    inputClassName,
    control,
    defaultValue = "#000000",
    ...props
  }: ColorFormElementProps<TFieldValues, TName>) => {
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
              <div className="flex items-center gap-3">
                <Input
                  type="color"
                  disabled={disabled}
                  className={cn(
                    "h-10 w-16 rounded-md border cursor-pointer p-1",
                    inputClassName
                  )}
                  {...field}
                  value={field.value || defaultValue}
                  {...props}
                />
                <Input
                  type="text"
                  placeholder={placeholder || "#000000"}
                  disabled={disabled}
                  className={cn("flex-1", inputClassName)}
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Validate hex color format
                    if (value === "" || /^#[0-9A-Fa-f]{6}$/.test(value)) {
                      field.onChange(value);
                    }
                  }}
                />
              </div>
            </FormControl>
            {helpText && <FormDescription>{helpText}</FormDescription>}
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }
);

ColorFormElement.displayName = "ColorFormElement";

export { ColorFormElement };
