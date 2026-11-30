import { logAuthEvent } from "@lapsi/shared/logger/auth-logger";
import { LoginDto, LoginResponseDto } from "@lapsi/shared/models/auth/login";
import {
  useAuthActions,
  useAuthStore,
} from "@lapsi/shared/stores/use-auth-store";
import { AnyType } from "@lapsi/shared/types/any-type";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";

// Auth API endpoints
const AUTH_ENDPOINTS = {
  login: "/Users/GenerateToken",
  profile: "/Users/Profile",
  refresh: "/Users/RefreshToken",
} as const;

// Auth API service
export class AuthApiService {
  private readonly baseURL: string;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || "";
  }

  async login(credentials: LoginDto): Promise<LoginResponseDto> {
    const response = await axios.post(
      `${this.baseURL}${AUTH_ENDPOINTS.login}`,
      credentials,
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      }
    );

    // Validate response with Zod schema
    return LoginResponseDto.parse(response.data);
  }

  async getProfile(): Promise<AnyType> {
    const token = useAuthStore.getState().token;

    if (!token) {
      throw new Error("No authentication token available");
    }

    const response = await axios.get(
      `${this.baseURL}${AUTH_ENDPOINTS.profile}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  }

  async refreshToken(refreshToken: string): Promise<LoginResponseDto> {
    const response = await axios.post(
      `${this.baseURL}${AUTH_ENDPOINTS.refresh}`,
      { refreshToken },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return LoginResponseDto.parse(response.data);
  }
}

// Create service instance
const authApiService = new AuthApiService();

// Custom hooks
export const useLogin = () => {
  const { login, setLoading } = useAuthActions();

  return useMutation({
    mutationFn: (credentials: LoginDto) => {
      setLoading(true);
      logAuthEvent.loginAttempt(credentials.username);
      return authApiService.login(credentials);
    },
    onSuccess: (response: LoginResponseDto, variables: LoginDto) => {
      login(response);
      logAuthEvent.loginSuccess(
        variables.username,
        "", //TODO: GET ID FROM API AND SET
        // response.user?.id,
        { timestamp: new Date().toISOString() }
      );
      toast.success("Login successful!");

      // Redirect to appropriate dashboard
      if (
        typeof window !== "undefined" &&
        typeof localStorage !== "undefined"
      ) {
        const redirectPath = localStorage.getItem("redirectPath") || "/admin";
        localStorage.removeItem("redirectPath");
        window.location.href = redirectPath;
      }
    },
    onError: (error: AxiosError<AnyType>, variables: LoginDto) => {
      setLoading(false);

      const errorMessage = GetLoginNetworkErrorMessage(error);
      if (errorMessage) toast.error(errorMessage);

      logAuthEvent.loginFailure(variables.username, errorMessage, {
        statusCode: error.response?.status,
        errorCode: error.code,
      });
    },
    onSettled: () => {
      setLoading(false);
    },
  });
};

export function GetLoginNetworkErrorMessage(error: AxiosError<AnyType>) {
  let errorMessage = "";

  // Handle specific error cases
  if (error.code === "ERR_NETWORK") {
    errorMessage = "Network error. Please check your connection.";
  } else if (error.response?.status === 400) {
    /* empty */
  } else if (error.response?.status === 401) {
    errorMessage = "Invalid username or password. Please try again.";
  } else if (error.response?.status === 429) {
    errorMessage = "Too many login attempts. Please try again later.";
    logAuthEvent.securityEvent("Rate limit exceeded", undefined, "high");
  } else if (error.response?.status === 500) {
    errorMessage = "Server error. Please try again later.";
  } else if (error.code === "ECONNABORTED") {
    errorMessage = "Request timeout. Please check your connection.";
  } else {
    errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Login failed. Please try again.";
  }

  return errorMessage;
}

export const useProfile = () => {
  const { isAuthenticated, token } = useAuthStore();

  return useQuery({
    queryKey: ["profile"],
    queryFn: () => authApiService.getProfile(),
    enabled: isAuthenticated && !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      // Don't retry on 401 errors
      if ((error as AxiosError)?.response?.status === 401) {
        return false;
      }
      return failureCount < 3;
    },
    // onError: (error) => {
    //   if (error.response?.status === 401) {
    //     const { logout } = useAuthActions();
    //     logout();
    //     toast.error("Session expired. Please login again.");
    //   }
    // },
  });
};

export const useRefreshToken = () => {
  const { login, logout } = useAuthActions();

  return useMutation({
    mutationFn: (refreshToken: string) =>
      authApiService.refreshToken(refreshToken),
    onSuccess: (response: LoginResponseDto) => {
      login(response);
      toast.success("Session refreshed successfully!");
    },
    onError: (error: AxiosError) => {
      console.error("Token refresh failed:", error);
      logout();
      toast.error("Session expired. Please login again.");

      if (typeof window !== "undefined") {
        window.location.href = "/auth/login2";
      }
    },
  });
};

export const useLogout = () => {
  const { logout } = useAuthActions();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      // Add any server-side logout logic here if needed
      return Promise.resolve();
    },
    onSuccess: () => {
      logAuthEvent.logout(user?.username, user?.id);
      logout();
      toast.success("Logged out successfully!");

      if (typeof window !== "undefined") {
        window.location.href = "/auth/login2";
      }
    },
    onError: (error) => {
      logAuthEvent.error(
        error instanceof Error ? error : new Error(String(error)),
        "logout"
      );
      // Force logout even if server request fails
      logout();

      if (typeof window !== "undefined") {
        window.location.href = "/auth/login2";
      }
    },
  });
};
