import { useIsMobile } from "@lapsi/shared/hooks/use-mobile";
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
import { UseMutationResult } from "@tanstack/react-query";
import React from "react";
import { FieldValues } from "react-hook-form";
import { AnyType } from "@lapsi/shared/types/any-type";

type CreateFormProps = {
  formId?: string;
};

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
  // ...createFormProps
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
          <div className="flex flex-col gap-4">{/* TODO: FORM HERE */}</div>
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
