"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CreateCategoryDto } from "@lapsi/ecommerce-domain/models/category";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useFormStore } from "@lapsi/shared/stores/use-form-store";
import { AnyType } from "@lapsi/shared/types/any-type";
import getZodDefaults from "@lapsi/ui/blocks/auto-detail/get-zod-defaults";
import { FormActions } from "@lapsi/ui/blocks/crud/generic-create-form";
import { Form, FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { useEffect, useState } from "react";
import {
  FieldValues,
  SubmitHandler,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import z from "zod";
export default function Page() {
    const apiName = "category";
  const { useUpsert } = useApiService(apiName);
  
  const form = useForm({
    resolver: zodResolver(CreateCategoryDto), //xx:fix type
    defaultValues: getZodDefaults(CreateCategoryDto), //xx:fix type
    mode: "onTouched", // Only validate after user interacts with field
    reValidateMode: "onChange", // Re-validate on change after first validation
  });


  const process = useUpsert<CreateCategoryDto>({
    form: form
  });
  
  const onSubmit = (data: z.infer<typeof CreateCategoryDto>) => {
    console.log("submit", data);
    process.mutate(data);
  };

  const formId = `product-category-form`;

  return (
    <>
      <BreadcrumbSection />
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Product Category</CardTitle>
          <CardDescription>Manage new product category details</CardDescription>
          <CardAction>
            <FormActions formId={formId} />
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-4 my-4">
          <FormProvider
            formId={formId}
            actionType="create"
            {...form}
            onSubmit={onSubmit}
          >
            <FormElement.Text name="name" label="Name" required />
            <FormElement.Textarea name="description" label="Description" />
            <FormElement.FileUpload name="imageGuid" label="Category Image" />
            <FormElement.ServerSearch
              apiService={useApiService}
              endpoint="Category"
              displayKey="name"
              valueKey="id"
              searchKey="name"
              name="parentCategoryId"
              label="Parent Category"
            />
          </FormProvider>
        </CardContent>
        <CardFooter>
          <FormActions formId={formId} />
        </CardFooter>
      </Card>
    </>
  );
}

type MyFormProviderProps<T extends FieldValues> = {
  formId: string;
  actionType: "create" | "update";
  children: React.ReactNode;
  onSubmit: SubmitHandler<AnyType>;
} & UseFormReturn<T>;

const FormProvider = <T extends FieldValues>({
  formId,
  actionType,
  children,
  onSubmit,
  ...formMethods
}: MyFormProviderProps<T>) => {
    const formStore = useFormStore();
    
    const [validationErrors, setValidationErrors] = useState<string[]>([]);
    

  useEffect(() => {
    formStore.setFormState({ formId, feature: "config.apiName", actionType });
    return () => {
      formStore.removeFormState();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId, actionType]);

  useEffect(() => {
    if(formStore.resetFlag){
        formMethods.reset();
        setValidationErrors([]);
        formStore.setResetFlag(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formStore.resetFlag])



  const onInvalidSubmit = (errors: AnyType) => {
    // Convert React Hook Form errors to user-friendly messages
    const errorMessages = Object.entries(errors).map(
      ([field, error]: [string, AnyType]) => {
        return `${field}: ${error?.message || "Invalid input"}`;
      }
    );
    setValidationErrors(errorMessages);
  };

  return (
    <Form {...formMethods}>
      <form
        id={formId}
        onSubmit={formMethods.handleSubmit(onSubmit, onInvalidSubmit)}
        className="space-y-4"
      >
        {/* Display validation errors */}
        {validationErrors.length > 0 && (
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
        )}

        {children}
      </form>
    </Form>
  );
};
