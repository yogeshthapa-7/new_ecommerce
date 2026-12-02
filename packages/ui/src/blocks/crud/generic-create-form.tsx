"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import {
  ListDto
} from "@lapsi/shared/models/base/base-dtos";
import { useFormStore } from "@lapsi/shared/stores/use-form-store";
import { AnyType } from "@lapsi/shared/types/any-type";
import { SchemaFormGenerator } from "@lapsi/ui/blocks/crud/schema-form-generator";
import { useFieldValidation } from "@lapsi/ui/blocks/crud/use-field-validation";
import { Form } from "@lapsi/ui/blocks/form/form";
import { Button } from "@lapsi/ui/components";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z, ZodError } from "zod";

interface GenericCreateFormProps {
  config: EntityConfig<ListDto>;
  actionType?: "create" | "update";
  updateKey?: string; // Optional key to identify the record to update. Only required if actionType is "update"
  entityName: string;
  apiName: string;
  excludeFields?: string[];
  defaultValues?: AnyType;
  customFields?: Record<string, React.ComponentType<AnyType>>;
  layout?: "grid-1-col" | "grid-2-col" | "grid-3-col";
  className?: string;
  // Dialog props
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  dialogTitle?: string;
  dialogDescription?: string;
}

export function GenericCreateForm({
  config,
  actionType = "create",
  updateKey,
  defaultValues: updateValue,
  // entityName,
  // apiName,
  // excludeFields = [],
  // customFields = {},
  // layout = "grid-2-col",
  className = "",
  // Dialog props
  // open,
  // onOpenChange,
  // dialogTitle,
  // dialogDescription,
}: GenericCreateFormProps) {
  //  if (actionType === "update" && !updateKey) {
  //     throw new Error(
  //       "UpdateKey is required when actionType is 'update' in GenericCreateForm"
  //     );
  //   }

  const { useUpsert } = useApiService(config.apiName);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const router = useRouter();
  // Create unique form ID to avoid conflicts
  const formId = React.useMemo(
    () => `${config.entityName}-form`, //TODO: add other parameters to make it unique
    // () => `${entityName}-form-${Math.random().toString(36).substr(2, 9)}`,
    [config.entityName]
  );
  const formStore = useFormStore();

  useEffect(() => {
    formStore.setFormState({ formId, feature: config.apiName, actionType });
    return () => {
      formStore.removeFormState();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId, config.apiName, actionType]);

  useEffect(() => {
    onReset();
    formStore.setResetFlag(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formStore.resetFlag]);

  const schema = config.schemas.create;
  // Add real-time field validation
  const { validateAllFields, clearAllErrors } = useFieldValidation(schema);

  // Handle validation errors and provide user-friendly messages
  const handleValidationError = useCallback((error: ZodError) => {
    const errorMessages = error.issues.map((issue) => {
      const field = issue.path.join(".");
      return `${field}: ${issue.message}`;
    });
    setValidationErrors(errorMessages);
    return errorMessages;
  }, []);

  useEffect(() => {
    validationErrors.forEach((error) => {
      console.log("Validation error:", error);
      // form.setError(field as Path<T>, errorObj);
    });
  }, [validationErrors]);

  const defaultValues = updateValue ?? config.formConfig!.defaultValues;

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema), //xx:fix type
    defaultValues: defaultValues, //xx:fix type
    mode: "onTouched", // Only validate after user interacts with field
    reValidateMode: "onChange", // Re-validate on change after first validation
  });

  const slugify = useCallback((value: string) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }, []);

  const lastAutoSlug = React.useRef<string>("");

  useEffect(() => {
    const values = form.getValues() as AnyType;
    if (!("title" in values) || !("slug" in values)) return;
    lastAutoSlug.current = slugify(String(values.title ?? ""));

    const subscription = form.watch((value, { name }) => {
      if (name !== "title" && name !== "slug") return;
      const title = String((value as AnyType)?.title ?? "");
      const slug = String((value as AnyType)?.slug ?? "");
      const nextAuto = slugify(title);

      if (name === "slug") {
        // if user manually changed slug away from auto, stop auto-updating
        if (slug !== nextAuto) return;
        lastAutoSlug.current = slug;
        return;
      }

      const currentSlug = String(form.getValues("slug" as AnyType) ?? "");
      if (!currentSlug || currentSlug === lastAutoSlug.current) {
        form.setValue("slug" as AnyType, nextAuto as AnyType, {
          shouldDirty: true,
          shouldValidate: true,
        });
        lastAutoSlug.current = nextAuto;
      }
    });
    return () => subscription.unsubscribe();
  }, [form, slugify]);

  const process = useUpsert<typeof schema>(
    {
      form: form,
      onSuccess: (data, variables, context) => {
        console.log("API mutation successful:", data, variables, context);
        setIsSubmitted(false); // Reset submission state to allow new submissions
        config.customLogic?.afterSubmit?.(form.getValues());
        form.reset(defaultValues); //xx:fix type);
        setValidationErrors([]); // Clear any validation errors
        clearAllErrors(); // Clear field errors

        router.replace(`/${config.entityName}/${(data as AnyType).id}`); // Redirect to list page after creation
      },
      onError: (error: AnyType) => {
        console.error("API mutation error:", error);
        setIsSubmitted(false); // Reset submission state to allow retry
        // Handle Zod validation errors from API
        if (error.name === "ZodError") {
          console.error("Zod validation error:", error.issues);
        }
      },
    },
    updateKey
  );

  const onReset = () => {
    form.reset(defaultValues);
    setValidationErrors([]); // Clear validation errors
    clearAllErrors(); // Clear field errors
  };

  // Pre-validate data before submission
  const validateData = useCallback(
    (data: AnyType) => {
      try {
        schema.parse(data);
        setValidationErrors([]); // Clear any previous errors
        return { success: true, data };
      } catch (error) {
        if (error instanceof ZodError) {
          const errorMessages = handleValidationError(error);
          console.error("Pre-submission validation failed:", errorMessages);
          return { success: false, errors: errorMessages };
        }
        throw error; // Re-throw non-Zod errors
      }
    },
    [schema, handleValidationError]
  );

  const onSubmit = (data: z.infer<typeof schema>) => {
    // Prevent double submission
    if (process.isPending) {
      console.log("Submission already in progress, ignoring");
      return;
    }

    try {
      // Use field validation hook for comprehensive validation
      const fieldValidation = validateAllFields(data);
      if (!fieldValidation.success) {
        console.error("Field validation failed:", fieldValidation.errors);
        const errorMessages = Object.entries(fieldValidation.errors).map(
          ([field, error]) => `${field}: ${error}`
        );
        setValidationErrors(errorMessages);
        return; // Don't submit if validation fails
      }

      // Pre-validate the data with schema
      const validation = validateData(data);
      if (!validation.success) {
        console.error("Schema validation failed, not submitting");
        return; // Don't submit if validation fails
      }

      // Clear all errors if validation passes
      setValidationErrors([]);
      clearAllErrors();

      // Apply custom logic before submit if provided
      const processedData = config.customLogic?.beforeSubmit
        ? config.customLogic.beforeSubmit(data)
        : data;

      if (actionType === "update") {
        processedData["updateKey"] = updateKey;
      }

      console.log("Submitting data:", processedData);
      process.mutate(processedData);
    } catch (error) {
      console.error("Form submission error:", error);
      if (error instanceof ZodError) {
        handleValidationError(error);
      }
    }
  };

  const onInvalidSubmit = (errors: AnyType) => {
    console.error("Form validation failed:", errors);

    // Convert React Hook Form errors to user-friendly messages
    const errorMessages = Object.entries(errors).map(
      ([field, error]: [string, AnyType]) => {
        return `${field}: ${error?.message || "Invalid input"}`;
      }
    );
    setValidationErrors(errorMessages);
  };

  const { handleSubmit } = form;

  const formContent = (
    <Form {...form} key={`form-${isSubmitted ? "submitted" : "ready"}`}>
      <form
        id={formId}
        onSubmit={handleSubmit(onSubmit, onInvalidSubmit)}
        className="space-y-6"
      >
        {/* Display validation errors */}
        {/* {validationErrors.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <h3 className="text-sm font-medium text-red-800 mb-2">
                  Please fix the following errors:
                </h3>
                <ul className="list-disc list-inside space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index} className="text-sm text-red-700">
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            )} */}

        <SchemaFormGenerator
          schema={schema}
          excludeFields={config.formConfig?.excludeFields}
          customFields={config.formConfig?.customFields}
          layout={config.formConfig?.layout}
          apiService={useApiService}
        />

        {/* Only show form buttons if not in dialog mode */}
        {/* {!open && (
              <div className="flex gap-2">
                <Button
                  type="submit"
                  variant="default"
                  disabled={process.isPending}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {process.isPending ? "Creating..." : `Create ${entityName}`}
                </Button>
    
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    form.reset(finalDefaultValues as AnyType); //xx:fix type;
                    setValidationErrors([]); // Clear validation errors
                    clearAllErrors(); // Clear field errors
                  }}
                  className="px-4 py-2"
                >
                  Reset
                </Button>
              </div>
            )} */}
      </form>
    </Form>
  );

  // Default behavior - return form without dialog
  return <div className={className}>{formContent}</div>;
}

export const FormActions = ({ formId }: { formId: string }) => {
  const formStore = useFormStore();
  const onReset = () => {
    formStore.setResetFlag(true);
  };

  let buttonText = "Submit";
  switch (formStore.actionType) {
    case "create":
      buttonText = formStore.isPending ? "Creating..." : `Create`;
      break;
    case "update":
      buttonText = formStore.isPending ? "Saving..." : `Save`;
      break;
  }
  return (
    <div className="flex gap-2">
      <Button
        type="submit"
        form={formId}
        variant="default"
        disabled={formStore.isPending}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        {buttonText}
      </Button>

      <Button
        type="reset"
        form={formId}
        variant="outline"
        onClick={() => onReset()}
        className="px-4 py-2"
      >
        Reset
      </Button>
    </div>
  );
};
