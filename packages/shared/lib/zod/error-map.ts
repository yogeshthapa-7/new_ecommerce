import { z } from "zod";
const errorMap: z.core.$ZodErrorMap = (issue) => {
  switch (issue.code) {
    case "invalid_type":
      if (issue.expected === "number") {
        return { message: `Must be a valid number` };
      }
      return {
        message: `Expected ${issue.expected}, received ${issue.received}`,
      };
    case "too_small":
      if (issue.minimum === 1) {
        return { message: `This field is required.` };
      }
      if (issue.origin === "string") {
        return { message: `Must be at least ${issue.minimum} characters` };
      }
      if (issue.origin === "number") {
        return { message: `Must be at least ${issue.minimum}` };
      }
      return { message: `Must be at least ${issue.minimum}` };
    case "too_big":
      if (issue.origin === "string") {
        return { message: `Must be no more than ${issue.maximum} characters` };
      }
      if (issue.origin === "number") {
        return { message: `Must be no more than ${issue.maximum}` };
      }
      break;
    case "invalid_format":
      if (issue.validation === "email") {
        return { message: "Please enter a valid email address" };
      }
      if (issue.validation === "url") {
        return { message: "Please enter a valid URL" };
      }
      break;
    case "custom":
      return { message: issue.message || "Invalid input" };
  }

  // Fallback to default message
  return { message: "Invalid input" };
};

export const ZodErrorConfig: z.core.$ZodConfig = {
  localeError: errorMap,
  customError: (issue)=>{
    return errorMap(issue);
  }
};
