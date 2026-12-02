// hooks/useApi.ts
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import {
  useMutation,
  UseMutationOptions,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import { AxiosError, isAxiosError } from "axios";
import { usePathname, useRouter } from "next/navigation";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { ApiService, PaginatedRequest, PaginatedResponse } from "../api/client";
import { AnyType } from "../types/any-type";

export function useApiService(endpoint: string) {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();

  //const apiService = new ApiService(`${PUBLIC_API_URL}/api/v1/${endpoint}`);
  let apiService;

  if (endpoint === "users/GenerateToken") {
    apiService = new ApiService(`${PUBLIC_API_URL}/${endpoint}`);
  } else {
    apiService = new ApiService(`${PUBLIC_API_URL}/api/v1/${endpoint}`);
  }

  // Get single item hook
  const useGetItem = <T>(id: string | number, options?: UseQueryOptions<T>) => {
    return useQuery<T>({
      queryKey: [endpoint, "item", id],
      queryFn: () => apiService.getItem<T>(id),
      enabled: !!id,
      ...options,
    });
  };

  // Get item by slug hook
  const useGetBySlug = <T>(slug: string, options?: UseQueryOptions<T>) => {
    return useQuery<T>({
      queryKey: [endpoint, "slug", slug],
      queryFn: () => apiService.getBySlug<T>(slug),
      enabled: !!slug,
      ...options,
    });
  };

  // Get item by Id
  const useGetById = <T>(id: number, options?: UseQueryOptions<T>) => {
    return useQuery<T>({
      queryKey: [endpoint, "id", id],
      queryFn: () => apiService.getById<T>(id),
      enabled: !!id,
      ...options,
    });
  };

  // Get list of items
  const useGet = <T>(options?: UseQueryOptions<T>) => {
    return useQuery<T>({
      queryKey: [endpoint],
      queryFn: () => apiService.getList<T>(),
      ...options,
    });
  };

  // Get RelatedItems using slug hook
  const useGetRelatedNews = <T>(
    slug: string,
    options?: UseQueryOptions<PaginatedResponse<T>>
  ) => {
    return useQuery<PaginatedResponse<T>>({
      queryKey: ["relatedNews", slug],
      queryFn: () => apiService.getRelatedItems<T>(slug),
      enabled: !!slug,
      ...options,
    });
  };

  // Get paginated list hook
  const useGetPaginatedList = <T>(
    params?: PaginatedRequest,
    options?: UseQueryOptions<PaginatedResponse<T>>
  ) => {
    return useQuery<PaginatedResponse<T>>({
      queryKey: [endpoint, "list", params],
      queryFn: () => apiService.getPaginatedList<T>(params),
      ...options,
    });
  };

  //Dropdown
  const useSelectList = <T>() => {
    return useQuery<PaginatedResponse<T>>({
      queryKey: [endpoint, "selectList"],
      queryFn: () => apiService.getDropdownList<T>(),
    });
  };

  // Search hook
  const useSearch = <T>(
    searchTerm: string,
    params?: PaginatedRequest,
    options?: UseQueryOptions<PaginatedResponse<T>>
  ) => {
    return useQuery<PaginatedResponse<T>>({
      queryKey: [endpoint, "search", searchTerm, params],
      queryFn: () => apiService.getSearch<T>(searchTerm, params),
      //enabled: !!searchTerm,
      ...options,
    });
  };

  type CreateMutationOptions<T extends FieldValues> = UseMutationOptions<
    T,
    Error,
    AnyType
  > & {
    form?: UseFormReturn<AnyType>;
  };

  type UpdateMutationOptions<T extends FieldValues & { updateKey: string }> =
    UseMutationOptions<T, Error, AnyType> & {
      form?: UseFormReturn<T>;
    };

  // Upsert Mutation Hook - Create + Update
  const useUpsert = <T extends FieldValues>(
    options?: CreateMutationOptions<T>,
    id?: string
  ) => {
    return useMutation<T, Error, AnyType>({
      mutationFn: (data) =>
        id ? apiService.update<T>(id, data) : apiService.create<T>(data),
      onMutate(variables) {
        console.log("onMutate", variables);
      },
      throwOnError: false,
      ...options,
      onError(error, variables, context) {
        if (options && options.form && isAxiosError(error)) {
          HandleServerValidation(options.form, error);
        }
        if (options?.onError) {
          options.onError(error, variables, context);
        }
      },
      onSuccess: (data, variables, context) => {
        const { id } = variables;
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "item", id] });
        //todo:xx:for development only. remove console later
        console.table([
          { request: variables, response: data, context: context },
        ]);
        if (options?.onSuccess) {
          options?.onSuccess(data, variables, context);
        } else if (data?.id) {
          router.replace(
            `${pathname.replace("/create", "").replace("/update", "")}/${
              data.id
            }`
          );
        }
      },
    });
  };

  // Create mutation hook
  const useCreate = <T extends FieldValues>(
    options?: CreateMutationOptions<T>
  ) => {
    return useMutation<T, Error, AnyType>({
      mutationFn: (data) => apiService.create<T>(data),
      onMutate(variables) {
        console.log("onMutate", variables);
      },
      throwOnError: false,
      ...options,
      onError(error, variables, context) {
        if (options && options.form && isAxiosError(error)) {
          HandleServerValidation(options.form, error);
        }
        if (options?.onError) {
          options.onError(error, variables, context);
        }
      },
      onSuccess: (data, variables, context) => {
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        //todo:xx:for development only. remove console later
        console.table([
          { request: variables, response: data, context: context },
        ]);
        if (options?.onSuccess) {
          options?.onSuccess(data, variables, context);
        } else if (data?.id) {
          router.replace(
            `${pathname.replace("/create", "").replace("/update", "")}/${
              data.id
            }`
          );
        }
      },
    });
  };

  // Update mutation hook
  const useUpdate = <T extends FieldValues & { updateKey: string }>(
    options?: UpdateMutationOptions<T>
  ) => {
    return useMutation<T, Error, { id: string | number; data: AnyType }>({
      mutationFn: ({ id, data }) => apiService.update<T>(id, data),
      onError(error, variables, context) {
        if (options && options.form && isAxiosError(error)) {
          HandleServerValidation(options.form, error);
        }
        if (options?.onError) {
          options.onError(error, variables, context);
        }
      },
      onSuccess: (data, variables, context) => {
        const { id } = variables;
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.invalidateQueries({ queryKey: [endpoint, "item", id] });
        if (options?.onSuccess) {
          options?.onSuccess(data, variables, context);
        } else {
          router.push(`${pathname}/${data.data?.id}`);
        }
      },
      ...options,
    });
  };

  // Delete mutation hook
  const useDelete = (
    options?: UseMutationOptions<void, Error, string | number>
  ) => {
    return useMutation<void, Error, string | number>({
      mutationFn: (id) => apiService.delete(id),
      ...options,
      onSuccess: (data, variables, context) => {
        const id = variables;
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.removeQueries({ queryKey: [endpoint, "item", id] });

        console.table([
          { request: variables, response: data, context: context },
        ]);
        if (options?.onSuccess) {
          options?.onSuccess(data, variables, context);
        }
      },
    });
  };

  //To Approve
  const useApprove = (
    options?: UseMutationOptions<void, Error, string | number>
  ) => {
    return useMutation<void, Error, string | number>({
      mutationFn: (updateKey) => apiService.patch(updateKey),
      ...options,
      onSuccess: (data, variables, context) => {
        const id = variables;
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.removeQueries({ queryKey: [endpoint, "item", id] });

        console.table([
          { request: variables, response: data, context: context },
        ]);
        if (options?.onSuccess) {
          options?.onSuccess(data, variables, context);
        }
      },
    });
  };

  //To Reject
  const useReject = <
    T extends FieldValues & { updateKey: string } & { remarks: string },
  >(
    options?: UpdateMutationOptions<T>
  ) => {
    return useMutation<T, Error, { updateKey: string; remarks: string }>({
      mutationFn: ({ updateKey, remarks }) =>
        apiService.reject<T>(updateKey, remarks),
      ...options,
      onSuccess: (data, variables, context) => {
        const id = variables;
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        queryClient.removeQueries({ queryKey: [endpoint, "item", id] });

        console.table([
          { request: variables, response: data, context: context },
        ]);
        if (options?.onSuccess) {
          options?.onSuccess(data, variables, context);
        }
      },
    });
  };

  // Bulk operations
  const useBulkCreate = <T>(
    options?: UseMutationOptions<T[], Error, AnyType[]>
  ) => {
    return useMutation<T[], Error, AnyType[]>({
      mutationFn: (data) => apiService.bulkCreate<T>(data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [endpoint] });
      },
      ...options,
    });
  };

  const useBulkDelete = (
    options?: UseMutationOptions<void, Error, (string | number)[]>
  ) => {
    return useMutation<void, Error, (string | number)[]>({
      mutationFn: (ids) => apiService.bulkDelete(ids),
      onSuccess: (_, ids) => {
        queryClient.invalidateQueries({ queryKey: [endpoint] });
        ids.forEach((id) => {
          queryClient.removeQueries({ queryKey: [endpoint, "item", id] });
        });
      },
      ...options,
    });
  };

  return {
    // Query hooks
    useGetItem,
    useGetBySlug,
    useGetById,
    useGet,
    useGetRelatedNews,
    useGetPaginatedList,
    useSearch,
    useSelectList,

    // Mutation hooks
    useUpsert,
    useCreate,
    useUpdate,
    useDelete,
    useBulkCreate,
    useBulkDelete,

    useReject,
    useApprove,

    // Direct access to service
    apiService,
  };
}

const GlobalErrorResponse = z.object({
  error: z.string(),
  message: z.string().nullish(),
  userFriendlyMessage: z.string().nullish(),
  entityType: z.string().nullish(),
  technicalDetails: z
    .object({
      innerMessage: z.string().nullish(),
      affectedEntity: z.string().nullish(),
    })
    .nullish(),
});

interface ValidationErrorResponse {
  type: string;
  title: string;
  status: number;
  detail: string;
  validationLevel: string;
  errors: {
    [key: string]: string[];
  };
}

export const ParseServer400Error = <T extends FieldValues>(
  error: AxiosError,
  form?: UseFormReturn<T>
) => {
  if (!error) return;
  if (error.status === 400) {
    const responseData = error?.response?.data as ValidationErrorResponse;
    const errors = responseData.errors;
    if (errors) {
      const transformedErrors = TransformServerValidationErrors(errors);
      if (form) {
        Object.entries(transformedErrors).forEach(([field, errorObj]) => {
          form.setError(field as Path<T>, errorObj);
        });
      }
      return responseData;
    }
    const globalError = GlobalErrorResponse.safeParse(error?.response?.data);
    if (globalError.success) {
      toast.error(globalError.data.message || "Something went wrong");
      return responseData;
    }
  }
};
export const GetFirstErrorMessage = (
  response: ValidationErrorResponse
): string | undefined => {
  return Object.values(response?.errors ?? {})[0]?.[0];
};

const HandleServerValidation = <T extends FieldValues>(
  form: UseFormReturn<T>,
  error: AxiosError
) => {
  if (error.status === 400) {
    ParseServer400Error(error, form);
  } else {
    toast.warning("0. Unhandled error warning.");
    // setSubmitMessage('An unexpected error occurred. Please try again.');
  }
};

// Helper function to transform API errors to React Hook Form format
export const TransformServerValidationErrors = (
  apiErrors: Record<string, string[]>
) => {
  const transformedErrors: Record<string, { message: string }> = {};

  Object.entries(apiErrors).forEach(([field, messages]) => {
    // Convert PascalCase to camelCase for field names
    const camelCaseField = field.charAt(0).toLowerCase() + field.slice(1);
    transformedErrors[camelCaseField] = {
      message: messages[0]!, // Take the first error message
    };
  });

  return transformedErrors;
};
