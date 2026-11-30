"use client";

import Humanize from "@lapsi/shared/helpers/humanize";
import { AnyType } from "@lapsi/shared/types/any-type";
import {
  FieldRenderers,
  RenderField,
} from "@lapsi/ui/blocks/auto-detail/field-renderer";
import {
  getActualDataDefinitionFromScheme,
  getFieldTypeFromSchema,
} from "@lapsi/ui/blocks/auto-detail/get-field-type-from-schema";

type DetailSchemaFieldProps = {
  label: string;
  value: AnyType;
  fieldSchema?: AnyType;
  className?: string;
};
// Main Detail Field Component
export const DetailSchemaField = ({
  label,
  value,
  fieldSchema,
  className,
}: DetailSchemaFieldProps) => {
  const fieldType = getFieldTypeFromSchema(fieldSchema);
  const meta = fieldSchema.meta() || {};

  //XX: DEVELOPMENT DATA TYPE TEST PROCESS
  if (label == "productImages") {
    console.log("label", label);
    console.log("meta", fieldSchema.meta());
    console.log("1. meta>type", fieldSchema.meta()?.type);
    console.log(
      "2. fieldSchema.def?.innerType?.format",
      fieldSchema.def?.innerType?.format
    );
    console.log("3. format", fieldSchema.format);
    console.log(
      "4. fieldSchemaa>def",
      getActualDataDefinitionFromScheme(fieldSchema)
    );
    console.log("5. fieldSchema._def.typeName", fieldSchema._def.typeName);

    console.log("fieldSchemaa", fieldSchema);
    console.log("Final Field Type", fieldType);
  }

  const Renderer = RenderField(fieldType) || FieldRenderers.text;

  return (
    <div className={`py-2 ${className}`}>
      <Renderer
        label={Humanize.TitleCase(Humanize.Word(label))}
        value={value}
        meta={meta}
      />
    </div>
  );
};
