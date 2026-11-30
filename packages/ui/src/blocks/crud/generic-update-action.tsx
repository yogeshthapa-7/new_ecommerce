"use client";

import { Button } from "@lapsi/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@lapsi/ui/components/dialog";
import { GenericCreateForm } from "@lapsi/ui/blocks/crud/generic-create-form";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { AnyType } from "@lapsi/shared/types/any-type";

interface GenericUpdateActionProps {
  id: number;
  apiName: string;
  entityName: string;
  schemas: {
    update: z.ZodSchema;
    detail: z.ZodSchema;
  };
  data?: AnyType;
  trigger?: React.ReactNode;
}

export function GenericUpdateAction({
  id,
  apiName,
  entityName,
  schemas,
  data,
  trigger
}: GenericUpdateActionProps) {
  const [open, setOpen] = useState(false);

  const defaultTrigger = (
    <Button variant="outline" size="sm">
      <Pencil className="h-4 w-4 mr-2" />
      Edit
    </Button>
  );

  // Create a config object similar to what GenericCreateForm expects
  const config = {
    apiName,
    entityName,
    schemas: {
      list: schemas.detail,
      create: schemas.update, // Use update schema for the form
      detail: schemas.detail,
      update: schemas.update,
    },
    formConfig: {
      defaultValues: data,
      layout: "grid-2-col" as const,
      excludeFields: ["id", "createdAt", "updatedAt"],
    },
    meta: {
      title: `${entityName}s`,
      titleSecondary: entityName,
    },
    permissions: {
      create: false,
      read: true,
      update: true,
      delete: false,
    },
    tableConfig: {
      columns: [],
    },
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit {entityName}</DialogTitle>
          <DialogDescription>
            Make changes to the {entityName.toLowerCase()} here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <GenericCreateForm
            config={config}
            actionType="update"
            updateKey={String(id)}
            entityName={entityName}
            apiName={apiName}
            defaultValues={data}
            open={open}
            onOpenChange={setOpen}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}