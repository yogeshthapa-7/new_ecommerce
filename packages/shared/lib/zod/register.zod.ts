import { ZodErrorConfig } from "@lapsi/shared/lib/zod/error-map";
import z from "zod";

let isInitialized = false;

export const RegisterZod = () => {
  if (isInitialized) return;

  z.config(ZodErrorConfig);
  isInitialized = true;
  if (process.env.NODE_ENV === "development") {
    console.log("Zod v4 Global Config Initialized");
  }
};
