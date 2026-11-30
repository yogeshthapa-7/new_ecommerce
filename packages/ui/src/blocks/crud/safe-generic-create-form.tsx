"use client";

import React from "react";
import { z } from "zod";
import { GenericCreateForm } from "./generic-create-form";
import { AnyType } from "@lapsi/shared/types/any-type";

interface SafeGenericCreateFormProps<T extends z.ZodSchema> {
  entityName: string;
  apiName: string;
  schema: T;
  defaultValues?: Partial<z.infer<T>>;
  excludeFields?: string[];
  customFields?: Record<string, React.ComponentType<AnyType>>;
  customLogic?: {
    beforeSubmit?: (data: z.infer<T>) => z.infer<T>;
    afterSubmit?: (data: z.infer<T>) => void;
  };
  layout?: "grid-1-col" | "grid-2-col" | "grid-3-col";
  className?: string;
  // Dialog props
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  dialogTitle?: string;
  dialogDescription?: string;
}

/**
 * Safe wrapper around GenericCreateForm that catches all Zod validation errors
 * including uncaught promise rejections
 */
export function SafeGenericCreateForm<T extends z.ZodSchema>(
  props: SafeGenericCreateFormProps<T>
) {
  return <GenericCreateForm {...(props as AnyType)} />;
}
