//TODO: WIP: Creating custom auto-from implementation to automatically generate pages

import { Button } from "@lapsi/ui/components/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@lapsi/ui/components/drawer";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@lapsi/ui/blocks/form/form";
import { Input } from "@lapsi/ui/components/input";
import { useIsMobile } from "@lapsi/shared/hooks/use-mobile";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseMutationResult } from "@tanstack/react-query";
import React from "react";
import { FieldValues, Form, useForm } from "react-hook-form";
import z from "zod";
import { AnyType } from "@lapsi/shared/types/any-type";

type CreateFormProps = {
  formId?: string;
  schema: AnyType;
  defaultValues?: AnyType;
};

function SchemaForm({
  // formId = "createForm",
  // defaultValues,
  schema,
}: // ...autoFormProps
Readonly<CreateFormProps>) {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    //xx
    defaultValues: {
      storeName: "",
      storeDescription: "",
      logoUrl: "",
      bannerUrl: "",
      contactEmail: "",
      contactPhone: "",
      websiteUrl: "",
      socialMediaLinks: "",
      taxId: "",
      bankAccountInfo: "",
      commissionRate: 0,
    },
  });
  const fields = Object.entries(schema.shape);
  fields.map(([key]) => {
    console.log("key", key);
  });

  return (
    <>
      <h1>Form</h1>
      <Form {...form}>
        <form className="space-y-4">
          {/* <FormElement name="storeName" label="Store Name" required>
            <Input placeholder="Enter Store Name" />
          </FormElement> */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <FormField
              control={form.control}
              name={""}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    <span className="text-red-600">*</span>
                  </FormLabel>
                  <FormControl>
                    {" "}
                    <Input placeholder="Enter Store Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* {fields.map(([key, fieldSchema], index) => (
              <FormElement key={key} name={key} label={key} required>
                <Input placeholder={key} />
              </FormElement>
            ))} */}
          </div>
        </form>
      </Form>
    </>
  );
}

type CreateFormDrawerProps<T extends FieldValues> = {
  apiName: string;
  heading: string;
  subHeading?: string;
  trigger?: React.ReactElement;
  mutationProcess: UseMutationResult<T, Error, AnyType, unknown>;
} & CreateFormProps;

export function CreateFormDrawer<T extends FieldValues>({
  heading,
  subHeading,
  trigger,
  formId = "createForm",
  mutationProcess,
  // apiName,
  ...createFormProps
}: CreateFormDrawerProps<T>) {
  const isMobile = useIsMobile();

  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        {trigger || (
          <Button
            variant="link"
            className="text-foreground w-fit px-0 text-left"
          >
            {heading}
          </Button>
        )}
      </DrawerTrigger>
      <DrawerContent className="max-w-lg w-lg lg:w-full sm:w-full md:w-full">
        <DrawerHeader className="gap-1">
          <DrawerTitle>{heading}</DrawerTitle>
          {subHeading && <DrawerDescription>{subHeading}</DrawerDescription>}
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
          <div className="flex flex-col gap-4">
            <SchemaForm
              formId={formId}
              // formProps={{ id: formId }}
              {...createFormProps}
            ></SchemaForm>
          </div>
        </div>
        <DrawerFooter>
          <Button form={formId} disabled={mutationProcess.isPending}>
            Submit
          </Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
