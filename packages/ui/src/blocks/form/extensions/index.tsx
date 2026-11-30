"use client";

import { Skeleton } from "@lapsi/ui/components/skeleton";
import dynamic from "next/dynamic";

// Core extensions - loaded immediately for best UX
import { CheckboxFormElement } from "@lapsi/ui/blocks/form/extensions/checkbox";
import { ColorFormElement } from "@lapsi/ui/blocks/form/extensions/color";
import { NumberFormElement } from "@lapsi/ui/blocks/form/extensions/number";
import { SelectFormElement } from "@lapsi/ui/blocks/form/extensions/select";
import { TextFormElement } from "@lapsi/ui/blocks/form/extensions/text";
import { TextareaFormElement } from "@lapsi/ui/blocks/form/extensions/textarea";

// Advanced extensions - dynamically loaded for better performance
const PasswordFormElement = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/extensions/password").then((mod) => ({
      default: mod.PasswordFormElement,
    })),
  {
    loading: () => <Skeleton className="h-20 w-full" />,
    ssr: false,
  }
);

const ServerSearchFormElement = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/extensions/server-search").then((mod) => ({
      default: mod.ServerSearchFormElement,
    })),
  {
    loading: () => (
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-10 w-full" />
      </div>
    ),
    ssr: false,
  }
);

const DateFormElement = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/extensions/date").then((mod) => ({
      default: mod.DateFormElement,
    })),
  {
    loading: () => (
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-10 w-full" />
      </div>
    ),
    ssr: false,
  }
);

const FileFormElement = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/extensions/file").then((mod) => ({
      default: mod.FileFormElement,
    })),
  {
    loading: () => (
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-16 w-full" />
      </div>
    ),
    ssr: false,
  }
);

const SwitchFormElement = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/extensions/switch").then((mod) => ({
      default: mod.SwitchFormElement,
    })),
  {
    loading: () => (
      <div className="flex flex-row items-center justify-between rounded-lg border p-4">
        <div className="space-y-0.5">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-3 w-32" />
        </div>
        <Skeleton className="h-6 w-11" />
      </div>
    ),
    ssr: false,
  }
);

const RadioFormElement = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/extensions/radio").then((mod) => ({
      default: mod.RadioFormElement,
    })),
  {
    loading: () => (
      <div className="space-y-3">
        <Skeleton className="h-4 w-20" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-36" />
        </div>
      </div>
    ),
    ssr: false,
  }
);

// Export all extensions
export {
  CheckboxFormElement,
  ColorFormElement,
  DateFormElement,
  FileFormElement,
  NumberFormElement,
  // Advanced extensions (dynamically loaded)
  PasswordFormElement,
  RadioFormElement,
  SelectFormElement,
  ServerSearchFormElement,
  SwitchFormElement,
  TextareaFormElement,
  // Core extensions (immediately available)
  TextFormElement,
};

// Re-export types from individual components
export type { CheckboxFormElementProps } from "@lapsi/ui/blocks/form/extensions/checkbox";
export type { ColorFormElementProps } from "@lapsi/ui/blocks/form/extensions/color";
export type { DateFormElementProps } from "@lapsi/ui/blocks/form/extensions/date";
export type { FileFormElementProps } from "@lapsi/ui/blocks/form/extensions/file";
export type { NumberFormElementProps } from "@lapsi/ui/blocks/form/extensions/number";
export type { PasswordFormElementProps } from "@lapsi/ui/blocks/form/extensions/password";
export type { RadioFormElementProps } from "@lapsi/ui/blocks/form/extensions/radio";
export type {
  SelectFormElementProps,
  SelectOption,
} from "@lapsi/ui/blocks/form/extensions/select";
export type { ServerSearchFormElementProps } from "@lapsi/ui/blocks/form/extensions/server-search";
export type { SwitchFormElementProps } from "@lapsi/ui/blocks/form/extensions/switch";
export type { TextFormElementProps } from "@lapsi/ui/blocks/form/extensions/text";
export type { TextareaFormElementProps } from "@lapsi/ui/blocks/form/extensions/textarea";
