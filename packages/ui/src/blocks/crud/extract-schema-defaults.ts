import { AnyType } from "@lapsi/shared/types/any-type";
import { z } from "zod";

/**
 * Extracts default values from a Zod schema
 * This helps prevent validation errors for required fields that don't have defaults
 */
export function extractSchemaDefaults<T extends z.ZodSchema>(
  schema: T
): Partial<z.infer<T>> {
  const defaults: AnyType = {};

  try {
    // Extract shape from schema
    const shape = (schema as AnyType).shape || (schema._def as AnyType).shape();

    if (!shape) {
      console.warn("Schema shape not found, cannot extract defaults");
      return defaults;
    }

    Object.entries(shape).forEach(([fieldName, fieldSchema]: [string, AnyType]) => {
      const defaultValue = extractFieldDefault(fieldSchema);
      if (defaultValue !== undefined) {
        defaults[fieldName] = defaultValue;
      }
    });

    return defaults;
  } catch (error) {
    console.warn("Error extracting schema defaults:", error);
    return defaults;
  }
}

/**
 * Extracts default value for a single field from its Zod schema
 */
function extractFieldDefault(fieldSchema: AnyType): AnyType {
  // Handle different Zod types
  const def = fieldSchema._def;

  // Check if field has an explicit default
  if (def.defaultValue !== undefined) {
    return typeof def.defaultValue === "function"
      ? def.defaultValue()
      : def.defaultValue;
  }

  // Handle optional fields (ZodOptional) - these can be undefined
  if (def.typeName === "ZodOptional") {
    const innerSchema = def.innerType;
    if (innerSchema) {
      const innerDefault = extractFieldDefault(innerSchema);
      // For optional fields, prefer undefined over empty defaults unless explicit default exists
      return innerDefault !== undefined ? innerDefault : undefined;
    }
    return undefined;
  }

  // Handle nullable fields (ZodNullable) - these need defaults to prevent validation errors
  if (def.typeName === "ZodNullable") {
    const innerSchema = def.innerType;
    if (innerSchema) {
      return extractFieldDefault(innerSchema);
    }
    return null;
  }

  // Handle different field types based on their typeName
  const type = def.typeName ?? def.type;
  switch (type) {
    case "ZodString":
    case "string":
      // Always return empty string for strings
      // Form validation will handle min length on user interaction, not on initialization
      return "";
    case "ZodNumber":
    case "number":
      return 0;
    case "ZodBoolean":
    case "boolean":
      return false;
    case "ZodDate":
    case "date":
    case "datetime":
      return new Date();
    case "ZodArray":
    case "array":
      return [];
    case "ZodObject":
    case "object":
      return {};
    case "ZodEnum":
    case "enum":
      // Return first enum value
      return def.values?.[0];
    default:
      return undefined;
  }
}

/**
 * Merges user-provided defaults with schema-extracted defaults
 * User-provided defaults take priority
 */
export function mergeWithSchemaDefaults<T extends z.ZodSchema>(
  schema: T,
  userDefaults: Partial<z.infer<T>> = {}
): Partial<z.infer<T>> {
  const schemaDefaults = extractSchemaDefaults(schema);
  console.log("schemaDefaults", schemaDefaults);
  return { ...schemaDefaults, ...userDefaults };
}
