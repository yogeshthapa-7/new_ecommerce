// lib/api/client.ts
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { AnyType } from "@lapsi/shared/types/any-type";
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { toast } from "sonner";

// Types
export interface PaginatedResponse<T = AnyType> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    // totalPages: number;
  };
  success: boolean;
}

export interface ApiError {
  message: string;
  userFriendlyMessage?: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// Axios instance with interceptors
const apiClient = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_API_URL || "/api") + "/api/v1" ,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Export apiClient for direct use in custom hooks
export { apiClient };

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    // Get token from Zustand store instead of localStorage
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiError>) => {
    const errorMessage =
      error.response?.data?.userFriendlyMessage ||
      error.response?.data?.message ||
      error.message ||
      "An unexpected error occurred";

    const { logout } = useAuthStore.getState();

    // Validation errors
    const validationErrors = error?.response?.data?.errors;

    // Handle different status codes
    switch (error.response?.status) {
      case 401:
        // Unauthorized - logout user and redirect to login
        logout();

        if (typeof window !== "undefined") {
          // Store current path for redirect after login
          localStorage.setItem("redirectPath", window.location.pathname);
          window.location.href = "/auth/login2";
        }
        break;
      case 403:
        toast.error(
          "Access denied. You don't have permission to perform this action."
        );
        break;
      case 404:
        toast.error("Resource not found.");
        break;
      case 400:
      case 422:
        // Validation errors
        if (validationErrors) {
          Object.values(validationErrors)
            .flat()
            .forEach((msg) => toast.error(msg));
        }
        //  else {
        //   toast.error(errorMessage);
        // }
        break;
      case 500:
        toast.error("Server error. Please try again later.");
        break;
      default:
        toast.error(errorMessage);
    }

    return Promise.reject(error);
  }
);

// Generic API class
export class ApiService {
  private baseEndpoint: string;

  constructor(endpoint?: string) {
    this.baseEndpoint = endpoint || "";
  }

  // Get single item
  async getItem<T>(
    id: string | number,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiClient.get(`${this.baseEndpoint}/${id}`, config);
    return response.data;
  }

  // Get item by slug
  async getBySlug<T>(slug: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.get(
      `${this.baseEndpoint}/detail/slug/${slug}`,
      config
    );
    return response.data;
  }

  // Get item by Id
  async getById<T>(id: number, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.get(
      `${this.baseEndpoint}/?id=${id}`,
      config
    );
    return response.data;
  }

  // TODO:This shall be moved to specific service as needed.
  // Get Related Item by slug
  async getRelatedItems<T>(
    slug: string,
    config?: AxiosRequestConfig
  ): Promise<PaginatedResponse<T>> {
    const response = await apiClient.get<PaginatedResponse<T>>(
      `${this.baseEndpoint}/${slug}`,
      config
    );
    return response.data;
  }

  // Get list of items
  async getList<T>(config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.get(this.baseEndpoint, config);
    return response.data;
  }

  // Get paginated list
  async getPaginatedList<T>(
    params?: PaginatedRequest,
    config?: AxiosRequestConfig,
    apiName?: string
  ): Promise<PaginatedResponse<T>> {
    const response = await apiClient.get<PaginatedResponse<T>>(
      apiName ? `${this.baseEndpoint}/${apiName}` : `${this.baseEndpoint}`,
      {
        ...config,
        params: params,
      }
    );
    return response.data;
  }

  async getDropdownList<T>(): Promise<PaginatedResponse<T>> {
    const response = await apiClient.get(this.baseEndpoint);
    return response.data;
  }

  async getSearch<T>(
    searchTerm: string,
    params?: PaginatedRequest,
    config?: AxiosRequestConfig
  ): Promise<PaginatedResponse<T>> {
    const response = await apiClient.get(`${this.baseEndpoint}`, {
      ...config,
      params: params,
    });
    return response.data;
  }

  // Create item
  async create<T>(data: AnyType, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.post(this.baseEndpoint, data, config);
    //toast.success("Item created successfully!");
    return response.data;
  }

  // Update item
  async update<T>(
    id: string | number,
    data: AnyType,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiClient.put(
      `${this.baseEndpoint}/${id}`,
      data,
      config
    );
    toast.success("Item updated successfully!");
    return response.data;
  }

  //To Reject
  async reject<T>(
    id: string | number,
    remarks: string
  ): Promise<T> {
    const response = await apiClient.post(
      `${this.baseEndpoint}/reject/${id}/${remarks}`
    );
    toast.success("Item Rejected Successfully");
    return response.data;
  }

  // Partial update
  async patch(id: string | number, config?: AxiosRequestConfig): Promise<void> {
    await apiClient.patch(`${this.baseEndpoint}/verify/${id}`, null, config);
    toast.success("Item approved successfully!");
  }

  // Delete item
  async delete(
    id: string | number,
    config?: AxiosRequestConfig
  ): Promise<void> {
    const response = await apiClient.delete(
      `${this.baseEndpoint}/${id}`,
      config
    );
    toast.success("Item deleted successfully!");
    return response.data;
  }

  // Bulk operations
  async bulkCreate<T>(data: AnyType[], config?: AxiosRequestConfig): Promise<T[]> {
    const response = await apiClient.post(
      `${this.baseEndpoint}/bulk`,
      data,
      config
    );
    toast.success(`${data.length} items created successfully!`);
    return response.data;
  }

  async bulkUpdate<T>(
    updates: { id: string | number; data: AnyType }[],
    config?: AxiosRequestConfig
  ): Promise<T[]> {
    const response = await apiClient.put(
      `${this.baseEndpoint}/bulk`,
      updates,
      config
    );
    toast.success(`${updates.length} items updated successfully!`);
    return response.data;
  }

  async bulkDelete(
    ids: (string | number)[],
    config?: AxiosRequestConfig
  ): Promise<void> {
    const response = await apiClient.delete(`${this.baseEndpoint}/bulk`, {
      ...config,
      data: { ids },
    });
    toast.success(`${ids.length} items deleted successfully!`);
    return response.data;
  }

  postForm = apiClient.postForm;

  // Basic get method without alterations
  async get<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    const url = this.baseEndpoint ? `${this.baseEndpoint}/${path}` : path;
    const response = await apiClient.get<T>(url, config);
    return response.data;
  }

  // Basic post method without alterations
  async post<T>(
    path: string,
    data: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const url = this.baseEndpoint ? `${this.baseEndpoint}/${path}` : path;
    const response = await apiClient.post<T>(url, data, config);
    return response.data;
  }

  // Basic put method without alterations
  async put<T>(
    path: string,
    data: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const url = this.baseEndpoint ? `${this.baseEndpoint}/${path}` : path;
    const response = await apiClient.put<T>(url, data, config);
    return response.data;
  }
}

export type PaginatedRequest = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: "asc" | "desc";
  filters?: FilterParams[];
  filterData?: string;
};

export type FilterOperator =
  | "equals"
  | "not_equals"
  | "contains"
  | "starts_with"
  | "ends_with"
  | "in"
  | "not_in"
  | "greater_than"
  | "greater_than_equal"
  | "less_than"
  | "less_than_equal"
  | "between"
  | "is_null"
  | "is_not_null";

export type FilterParams = {
  key: string;
  operator?: FilterOperator;
  value?: string | number | boolean | string[] | { min: string; max: string };
};
