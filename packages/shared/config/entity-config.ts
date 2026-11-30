import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";

// Base configuration type
export interface EntityConfig<ListT extends { id: number }> {
  entityName: string;
  apiName: string;
  meta: {
    title: string; //Used for plural form
    titleSecondary: string; //Used for singular form
    subtitle?: string;
  };
  schemas: {
    list: AnyType;
    create: AnyType;
    update: AnyType;
    detail: AnyType;
  };
  permissions: {
    create?: boolean;
    read?: boolean;
    update?: boolean;
    delete?: boolean;
  };
  tableConfig: {
    columns: ExtendedColumnDef<ListT>[];
    searchPlaceholder?: string;
  };
  formConfig?: {
    excludeFields?: string[];
    customFields?: Record<string, React.ComponentType<AnyType>>;
    layout?: "grid-1-col" | "grid-2-col" | "grid-3-col";
    defaultValues?: AnyType; //TODO: FIX TYPE
    // defaultValues?: Partial<CreateT>;
  };
  // customLogic?: {
  //   beforeSubmit?: (data: CreateT) => CreateT;
  //   afterSubmit?: (data: CreateT) => void;
  //   customActions?: Array<{
  //     label: string;
  //     icon?: React.ComponentType;
  //     action: (item: ListT) => void;
  //   }>;
  // };
  customLogic?: AnyType; //XX:TODO: FIX IT LATER
}
