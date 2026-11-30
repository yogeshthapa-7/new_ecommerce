"use client";

import { FormElement } from "@lapsi/ui/blocks/form/form";
import { Button } from "@lapsi/ui/components/button";
import { Checkbox } from "@lapsi/ui/components/checkbox";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { RadioGroup, RadioGroupItem } from "@lapsi/ui/components/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import { Switch } from "@lapsi/ui/components/switch";
import { Textarea } from "@lapsi/ui/components/textarea";
import { cn } from "@lapsi/ui/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import dynamic from "next/dynamic";
import * as React from "react";
import { useFormContext } from "react-hook-form";
export { ColorFormElement } from "@lapsi/ui/blocks/form/extensions/color";

// Lazy load heavy components
const RichTextEditor = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/rich-text-editor").then((mod) => ({
      default: mod.RichTextEditor,
    })),
  {
    ssr: false,
    loading: () => <div className="h-48 animate-pulse bg-muted rounded-md" />,
  }
);

// Types for form element props
interface BaseFormElementProps {
  name: string;
  label?: string;
  placeholder?: string;
  required?: true;
  disabled?: boolean;
  helpText?: string;
  className?: string;
}

interface TextFormElementProps extends BaseFormElementProps {
  type?: "text" | "email" | "url" | "tel";
  maxLength?: number;
  minLength?: number;
}

interface NumberFormElementProps extends BaseFormElementProps {
  min?: number;
  max?: number;
  step?: number | string;
}

interface TextareaFormElementProps extends BaseFormElementProps {
  rows?: number;
  maxLength?: number;
  minLength?: number;
}

interface SelectFormElementProps extends BaseFormElementProps {
  options: Array<{ label: string; value: string; disabled?: boolean }>;
  placeholder?: string;
}

interface CheckboxFormElementProps
  extends Omit<BaseFormElementProps, "placeholder"> {
  description?: string;
}

interface SwitchFormElementProps
  extends Omit<BaseFormElementProps, "placeholder"> {
  description?: string;
}

interface RadioFormElementProps
  extends Omit<BaseFormElementProps, "placeholder"> {
  options: Array<{ label: string; value: string; disabled?: boolean }>;
  orientation?: "horizontal" | "vertical";
}

interface RichTextFormElementProps extends BaseFormElementProps {
  minHeight?: number;
}

interface PasswordFormElementProps extends BaseFormElementProps {
  minLength?: number;
  maxLength?: number;
}

// interface ServerSearchFormElementProps extends BaseFormElementProps {
//   endpoint: string;
//   apiService: unknown;
//   searchKey?: string;
//   displayKey?: string;
//   valueKey?: string;
//   debounceMs?: number;
// }

interface DateFormElementProps extends BaseFormElementProps {
  showTime?: boolean;
  minDate?: Date;
  maxDate?: Date;
}

interface FileFormElementProps extends BaseFormElementProps {
  accept?: string;
  multiple?: boolean;
}

// Text Input Component
export const TextFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  type = "text",
  maxLength,
  minLength,
  className,
}: TextFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <Input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        minLength={minLength}
      />
    </FormElement>
  );
};

// Number Input Component
export const NumberFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  min,
  max,
  step,
  className,
}: NumberFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <Input
        type="number"
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
      />
    </FormElement>
  );
};

// Textarea Component
export const TextareaFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  rows = 3,
  maxLength,
  minLength,
  className,
}: TextareaFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <Textarea
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        minLength={minLength}
      />
    </FormElement>
  );
};

// Select Component
export const SelectFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  options,
  className,
}: SelectFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <Select disabled={disabled}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder || "Select an option"} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormElement>
  );
};

// Checkbox Component
export const CheckboxFormElement = ({
  name,
  label,
  required,
  disabled,
  helpText,
  description,
  className,
}: CheckboxFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <div className="flex items-center space-x-2">
        <Checkbox disabled={disabled} />
        {description && (
          <Label className="text-sm font-normal">{description}</Label>
        )}
      </div>
    </FormElement>
  );
};

// Switch Component
export const SwitchFormElement = ({
  name,
  label,
  required,
  disabled,
  helpText,
  description,
  className,
}: SwitchFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <div className="flex items-center space-x-2">
        <Switch disabled={disabled} />
        {description && (
          <Label className="text-sm font-normal">{description}</Label>
        )}
      </div>
    </FormElement>
  );
};

// Radio Group Component
export const RadioFormElement = ({
  name,
  label,
  required,
  disabled,
  helpText,
  options,
  orientation = "vertical",
  className,
}: RadioFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <RadioGroup
        disabled={disabled}
        className={cn(
          orientation === "horizontal"
            ? "flex flex-row space-x-4"
            : "flex flex-col space-y-2"
        )}
      >
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-2">
            <RadioGroupItem
              value={option.value}
              id={`${name}-${option.value}`}
              disabled={option.disabled}
            />
            <Label
              htmlFor={`${name}-${option.value}`}
              className="text-sm font-normal"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </FormElement>
  );
};

// Rich Text Editor Component
export const RichTextFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  minHeight = 200,
  className,
}: RichTextFormElementProps) => {
  const form = useFormContext();

  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <RichTextEditor
        content={form.watch(name) || ""}
        onChange={(content) => form.setValue(name, content)}
        placeholder={placeholder}
        disabled={disabled}
        minHeight={minHeight}
      />
    </FormElement>
  );
};

// Password Component (lazy loaded)
export const PasswordFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  minLength,
  maxLength,
  className,
}: PasswordFormElementProps) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <div className="relative">
        <Input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          disabled={disabled}
          minLength={minLength}
          maxLength={maxLength}
          className="pr-10"
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </Button>
      </div>
    </FormElement>
  );
};

// Date Component (lazy loaded)
export const DateFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  showTime = false,
  minDate,
  maxDate,
  className,
}: DateFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <Input
        type={showTime ? "datetime-local" : "date"}
        placeholder={placeholder}
        disabled={disabled}
        min={minDate?.toISOString().split("T")[0]}
        max={maxDate?.toISOString().split("T")[0]}
      />
    </FormElement>
  );
};

// File Component (lazy loaded)
export const FileFormElement = ({
  name,
  label,
  placeholder,
  required,
  disabled,
  helpText,
  accept,
  multiple = false,
  className,
}: FileFormElementProps) => {
  return (
    <FormElement
      name={name}
      label={label}
      required={required}
      helpText={helpText}
      className={className}
    >
      <Input
        type="file"
        placeholder={placeholder}
        disabled={disabled}
        accept={accept}
        multiple={multiple}
      />
    </FormElement>
  );
};
