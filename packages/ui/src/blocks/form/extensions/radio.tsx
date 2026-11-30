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
import { RadioGroup, RadioGroupItem } from "@lapsi/ui/components/radio-group";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import type { RadioFormElementProps } from "@lapsi/ui/blocks/form/types";

const RadioFormElement = React.memo(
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
    options,
    orientation = "vertical",
    radioClassName,
    control,
    ...props
  }: RadioFormElementProps<TFieldValues, TName>) => {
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
              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                disabled={disabled}
                className={cn(
                  orientation === "horizontal"
                    ? "flex flex-row space-x-4"
                    : "flex flex-col space-y-2",
                  radioClassName
                )}
                {...props}
              >
                {options?.map((option, index) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2"
                  >
                    <RadioGroupItem
                      value={String(option.value)}
                      id={`${String(name)}-${index}`}
                      disabled={option.disabled || disabled}
                    />
                    <label
                      htmlFor={`${String(name)}-${index}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {option.label}
                      {option.description && (
                        <div className="text-xs text-muted-foreground">
                          {option.description}
                        </div>
                      )}
                    </label>
                  </div>
                ))}
              </RadioGroup>
            </FormControl>
            {helpText && <FormDescription>{helpText}</FormDescription>}
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }
);

RadioFormElement.displayName = "RadioFormElement";

export { RadioFormElement };
export type { RadioFormElementProps };
