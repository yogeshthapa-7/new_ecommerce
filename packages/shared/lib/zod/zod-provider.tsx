"use client";
import { RegisterZod } from "@lapsi/shared/lib/zod/register.zod";
import { useLayoutEffect } from "react";

export function ZodProvider({ children }: { children: React.ReactNode }) {
  // useLayoutEffect runs before paint, ensuring no flashes of default messages
  useLayoutEffect(() => {
    RegisterZod();
  }, []);

  return <>{children}</>;
}