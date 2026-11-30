import type { FieldPath, FieldValues, Control } from "react-hook-form";
import type { ReactNode } from "react";
import { AnyType } from "@lapsi/shared/types/any-type";

// Base form element props that all extensions inherit
export interface BaseFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  label?: ReactNode | string;
  required?: boolean;
  helpText?: ReactNode | string;
  className?: string;
  disabled?: boolean;
  control?: Control<TFieldValues>;
}

// Text input specific props
export interface TextFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  type?: "text" | "email" | "url" | "search";
  autoComplete?: string;
  inputClassName?: string;
}

// Number input specific props
export interface NumberFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  placeholder?: string;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  precision?: number;
  inputClassName?: string;
}

// Password input specific props
export interface PasswordFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  placeholder?: string;
  showToggle?: boolean;
  autoComplete?: "new-password" | "current-password";
  inputClassName?: string;
}

// Textarea specific props
export interface TextareaFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  placeholder?: string;
  rows?: number;
  cols?: number;
  maxLength?: number;
  minLength?: number;
  resize?: "none" | "both" | "horizontal" | "vertical";
  inputClassName?: string;
}

// Select option interface
export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  description?: string;
  group?: string;
}

// Select specific props
export interface SelectFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  placeholder?: string;
  options: SelectOption[];
  multiple?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  loading?: boolean;
  selectClassName?: string;
}

// Checkbox specific props
export interface CheckboxFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  description?: ReactNode;
  checkboxClassName?: string;
}

// Switch specific props
export interface SwitchFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  description?: ReactNode;
  switchClassName?: string;
}

// Radio group option interface
export interface RadioOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  description?: string;
}

// Radio group specific props
export interface RadioFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  options: RadioOption[];
  orientation?: "horizontal" | "vertical";
  radioClassName?: string;
}

// Date input specific props
export interface DateFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
  dateFormat?: string;
  showTime?: boolean;
  inputClassName?: string;
}

// File input specific props
export interface FileFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in bytes
  maxFiles?: number;
  dropzone?: boolean;
  preview?: boolean;
  inputClassName?: string;
}

// Server search specific props
export interface ServerSearchFormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormElementProps<TFieldValues, TName> {
  endpoint: string;
  apiService: AnyType;
  searchKey?: string;
  displayKey?: string;
  valueKey?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  multiple?: boolean;
  preselectedItems?: Array<{
    id: string | number;
    label: string;
    value: string | number;
  }>;
  fetchSelectedItems?: boolean;
  enableSearch?: boolean;
  searchClassName?: string;
}

// Union type for all form element props
export type FormElementProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> =
  | TextFormElementProps<TFieldValues, TName>
  | NumberFormElementProps<TFieldValues, TName>
  | PasswordFormElementProps<TFieldValues, TName>
  | TextareaFormElementProps<TFieldValues, TName>
  | SelectFormElementProps<TFieldValues, TName>
  | CheckboxFormElementProps<TFieldValues, TName>
  | SwitchFormElementProps<TFieldValues, TName>
  | RadioFormElementProps<TFieldValues, TName>
  | DateFormElementProps<TFieldValues, TName>
  | FileFormElementProps<TFieldValues, TName>
  | ServerSearchFormElementProps<TFieldValues, TName>;

// Performance optimization flags
export interface FormElementConfig {
  enableBundleSplitting?: boolean;
  lazyLoadAdvancedComponents?: boolean;
  memoizeComponents?: boolean;
}
