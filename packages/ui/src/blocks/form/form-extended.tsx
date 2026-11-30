"use client";

// This file provides the FormElement with all extensions
import {
  CheckboxFormElement,
  ColorFormElement,
  DateFormElement,
  FileFormElement,
  NumberFormElement,
  PasswordFormElement,
  RadioFormElement,
  RichTextFormElement,
  SelectFormElement,
  SwitchFormElement,
  TextareaFormElement,
  TextFormElement,
} from "@lapsi/ui/blocks/form/extensions";
import { ServerSearchFormElement } from "@lapsi/ui/blocks/form/extensions/server-search";
import { FileUploadField } from "@lapsi/ui/blocks/form/file-upload-field";
import { FormElement } from "@lapsi/ui/blocks/form/form";
import { AnyType } from "@lapsi/shared/types/any-type";

// Create FormElement with extensions
const FormElementExtended = {
  ...FormElement,
  Text: TextFormElement,
  Number: NumberFormElement,
  Textarea: TextareaFormElement,
  Select: SelectFormElement,
  Checkbox: CheckboxFormElement,
  Color: ColorFormElement,
  Password: PasswordFormElement,
  ServerSearch: ServerSearchFormElement,
  Date: DateFormElement,
  File: FileFormElement,
  FileUpload: FileUploadField,
  Switch: SwitchFormElement,
  Radio: RadioFormElement,
  RichText: RichTextFormElement,
} as AnyType;

// Re-export everything from the base form module
export * from "@lapsi/ui/blocks/form/form";

// Export the extended FormElement as default
export { FormElementExtended as FormElement };

// Also export with explicit name for clarity
export { FormElementExtended };
