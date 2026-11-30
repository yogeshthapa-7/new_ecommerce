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
import { Textarea } from "@lapsi/ui/components/textarea";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import type { TextareaFormElementProps } from "@lapsi/ui/blocks/form/types";

const TextareaFormElement = React.memo(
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
    rows,
    cols,
    maxLength,
    minLength,
    resize = "vertical",
    inputClassName,
    control,
    ...props
  }: TextareaFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;

    const textareaStyle = React.useMemo(
      () => ({
        resize: resize,
      }),
      [resize]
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
              <Textarea
                placeholder={placeholder}
                disabled={disabled}
                rows={rows}
                cols={cols}
                maxLength={maxLength}
                minLength={minLength}
                style={textareaStyle}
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

TextareaFormElement.displayName = "TextareaFormElement";

export { TextareaFormElement };
export type { TextareaFormElementProps };
