"use client";

import React from "react";
import { useFormContext } from "react-hook-form";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { z, ZodError } from "zod";
import { AnyType } from "@lapsi/shared/types/any-type";

interface ValidatedFormElementProps {
  name: string;
  schema?: z.ZodSchema;
  fieldType: "text" | "number" | "email" | "textarea" | "date" | "switch" | "select" | "foreignKey";
  label?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  onValidationChange?: (fieldName: string, isValid: boolean, error?: string) => void;
  [key: string]: AnyType; // For additional props specific to field types
}

export function ValidatedFormElement({
  name,
  schema,
  fieldType,
  label,
  placeholder,
  required,
  className,
  onValidationChange,
  ...additionalProps
}: ValidatedFormElementProps) {
  const form = useFormContext();

  const validateField = (value: AnyType) => {
    if (!schema) return;

    try {
      // Extract the specific field schema if available
      const shape = (schema as AnyType).shape || (schema as AnyType)._def.shape();
      const fieldSchema = shape[name];
      
      if (fieldSchema) {
        fieldSchema.parse(value);
        onValidationChange?.(name, true);
      }
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessage = error.issues[0]?.message || 'Invalid input';
        onValidationChange?.(name, false, errorMessage);
        
        // Set form error
        form.setError(name, {
          type: 'validation',
          message: errorMessage
        });
      }
    }
  };

  const handleChange = (value: AnyType) => {
    // Validate on change after first interaction
    if (form.formState.touchedFields[name]) {
      validateField(value);
    }
  };

  const handleBlur = () => {
    // Validate on blur
    const value = form.getValues(name);
    validateField(value);
  };

  const commonProps = {
    name,
    label,
    placeholder,
    required: required || undefined,
    className,
    onBlur: handleBlur,
    onChange: (e: AnyType) => {
      // Handle different input types
      const value = e?.target ? e.target.value : e;
      handleChange(value);
    },
    ...additionalProps
  };

  // Render appropriate FormElement based on field type
  switch (fieldType) {
    case "text":
      return <FormElement.Text {...commonProps} />;
    case "email":
      return <FormElement.Text {...commonProps} type="email" />;
    case "textarea":
      return <FormElement.Textarea {...commonProps} />;
    case "number":
      return <FormElement.Number {...commonProps} />;
    case "date":
      return <FormElement.Date {...commonProps} />;
    case "switch":
      return <FormElement.Switch {...commonProps} />;
    case "select":
      return <FormElement.Select {...(commonProps as AnyType)} options={[]} />;
    case "foreignKey":
      return <FormElement.ServerSearch {...(commonProps as AnyType)} endpoint="" apiService={null as AnyType} />;
    default:
      return <FormElement.Text {...commonProps} />;
  }
}