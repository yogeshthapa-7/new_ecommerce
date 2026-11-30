import { z, ZodNullable } from "zod";

export default function getZodDefaults<T extends z.ZodTypeAny>(schema: T): z.infer<T> {
  if (schema instanceof z.ZodObject) {
    const obj: any = {};
    for (const key in schema.shape) {
      let field = schema.shape[key];
      if (field instanceof z.ZodOptional || field instanceof ZodNullable) {
        field = field.unwrap();
      } 
      if (field instanceof z.ZodOptional || field instanceof ZodNullable) {
        field = field.unwrap();
      } 
      if (field instanceof z.ZodObject) {
        obj[key] = getZodDefaults(field);
      } else if (field instanceof z.ZodArray) {
        obj[key] = [];
      } else if (field instanceof z.ZodString) {
        obj[key] = "";
      } else if (field instanceof z.ZodNumber) {
        obj[key] = 0;
      } else if (field instanceof z.ZodBoolean) {
        obj[key] = false;
      } else if (field instanceof z.ZodDefault) {
        obj[key] = field.def.defaultValue
      }else {
        console.log("Unhandled field type for defaults:", field, key);
        obj[key] = undefined;
      }
    }
    return obj;
  }
  return {} as z.infer<T>;
}