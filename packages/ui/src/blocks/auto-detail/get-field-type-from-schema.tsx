import { AnyType } from "@lapsi/shared/types/any-type";

// Helper function to detect field types from Zod schema
export const getFieldTypeFromSchema = (fieldSchema: AnyType) => {
  const typeName = fieldSchema._def.typeName;
  const checks = fieldSchema._def.checks || [];
  const meta = fieldSchema.meta() || {};
  // Check meta type first
  if (meta.type) return meta.type;
  //check inner format
  if (fieldSchema.def?.innerType?.format)
    return fieldSchema.def?.innerType?.format;
  // check format
  if (fieldSchema.format) return fieldSchema.format;
  //check def format
  if (fieldSchema.def?.type)
    return getActualDataDefinitionFromScheme(fieldSchema);

  // Detect based on Zod type and checks
  if (typeName === "ZodString") {
    const emailCheck = checks.find((check: AnyType) => check.kind === "email");
    const urlCheck = checks.find((check: AnyType) => check.kind === "url");
    const regexCheck = checks.find((check: AnyType) => check.kind === "regex");

    if (emailCheck) return "email";
    if (urlCheck) return "url";
    if (regexCheck) {
      const regex = regexCheck.regex;
      if (regex.source.includes("phone|tel")) return "phone";
      if (regex.source.includes("image|img|jpg|png|gif|jpeg|webp"))
        return "image";
    }

    return "text";
  }

  if (typeName === "ZodNumber") return "number";
  if (typeName === "ZodBoolean") return "boolean";
  if (typeName === "ZodDate") return "date";
  if (typeName === "ZodArray") return "array";
  if (typeName === "ZodObject") return "object";
  if (typeName === "ZodEnum") return "enum";

  return "text";
};

export function getActualDataDefinitionFromScheme(fieldSchema: AnyType) {
  if (!fieldSchema || !fieldSchema.def || !fieldSchema.def?.type) return;
  if (fieldSchema.format) return fieldSchema.format;
  if (["nullable", "optional"].includes(fieldSchema.def?.type)) {
    return getActualDataDefinitionFromScheme(fieldSchema.def?.innerType);
  } else if (fieldSchema.def?.innerType) {
    return getActualDataDefinitionFromScheme(fieldSchema.def?.innerType);
  } else {
    return fieldSchema.def?.type;
  }
}
