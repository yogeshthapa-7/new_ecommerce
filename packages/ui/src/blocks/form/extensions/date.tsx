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
import { Button } from "@lapsi/ui/components/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@lapsi/ui/components/popover";
import { Skeleton } from "@lapsi/ui/components/skeleton";
import { cn } from "@lapsi/ui/lib/utils";
import {
  useFormContext,
  type FieldValues,
  type FieldPath,
  type Control,
} from "react-hook-form";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import type { DateFormElementProps } from "@lapsi/ui/blocks/form/types";

// Dynamic import for Calendar component
const Calendar = dynamic(
  () =>
    import("../../../components/calendar").then((mod) => ({
      default: mod.Calendar,
    })),
  {
    loading: () => <Skeleton className="h-[300px] w-full" />,
    ssr: false,
  }
);

const DateFormElement = React.memo(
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
    minDate,
    maxDate,
    dateFormat = "PPP",
    // showTime = false,
    inputClassName,
    control,
    ...props
  }: DateFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <FormField
        control={fieldControl}
        name={name}
        render={({ field }) => (
          <FormItem className={cn("flex flex-col", className)}>
            {label && (
              <FormLabel>
                {label}
                {required && <span className="text-red-600 ml-1">*</span>}
              </FormLabel>
            )}
            <FormControl>
              <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !field.value && "text-muted-foreground",
                      inputClassName
                    )}
                    disabled={disabled}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {field.value ? (
                      format(field.value, dateFormat)
                    ) : (
                      <span>{placeholder || "Pick a date"}</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={(date) => {
                      field.onChange(date);
                      setIsOpen(false);
                    }}
                    disabled={(date) => {
                      if (disabled) return true;
                      if (minDate && date < minDate) return true;
                      if (maxDate && date > maxDate) return true;
                      return false;
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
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

DateFormElement.displayName = "DateFormElement";

export { DateFormElement };
export type { DateFormElementProps };
