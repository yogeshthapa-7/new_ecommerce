import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import axios, { AxiosProgressEvent } from "axios";
import { useState } from "react";

// File upload response from backend
export interface FileUploadResponse {
  fileGuid: string;
  fileName: string;
  contentType: string;
  size: number;
  message: string;
  success: boolean;
}

// Wrapper response with data field
export interface FileUploadResponseData {
  data: FileUploadResponse;
  isSuccess: boolean;
  message: string;
}

export interface UploadProgress {
  percentage: number;
  loaded: number;
  total: number;
}

/**
 * Hook for uploading files to the backend
 * Uses the /api/v1/file/upload endpoint
 */
export function useFileUpload() {
  const [uploadProgress, setUploadProgress] = useState<UploadProgress>({
    percentage: 0,
    loaded: 0,
    total: 0,
  });

  const uploadMutation = useMutation<
    FileUploadResponseData,
    Error,
    { file: File; description?: string }
  >({
    mutationFn: async ({ file, description }) => {
      const formData = new FormData();
      formData.append("file", file);
      if (description) {
        formData.append("description", description);
      }

      // Get token from localStorage
      const token = localStorage.getItem("accessToken");

      const response = await axios.post<FileUploadResponseData>(
        `${PUBLIC_API_URL}/api/v1/file/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          onUploadProgress: (progressEvent: AxiosProgressEvent) => {
            const percentage = progressEvent.total
              ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
              : 0;
            setUploadProgress({
              percentage,
              loaded: progressEvent.loaded,
              total: progressEvent.total || 0,
            });
          },
        }
      );

      return response.data;
    },
    onSuccess: () => {
      // Reset progress after successful upload
      setUploadProgress({ percentage: 0, loaded: 0, total: 0 });
    },
    onError: () => {
      // Reset progress on error
      setUploadProgress({ percentage: 0, loaded: 0, total: 0 });
    },
  });

  return {
    upload: uploadMutation.mutateAsync,
    uploadSync: uploadMutation.mutate,
    isUploading: uploadMutation.isPending,
    uploadProgress,
    error: uploadMutation.error,
    reset: uploadMutation.reset,
  };
}

/**
 * Hook for uploading multiple files to the backend
 */
export function useMultipleFileUpload() {
  const [uploadProgress, setUploadProgress] = useState<UploadProgress>({
    percentage: 0,
    loaded: 0,
    total: 0,
  });

  const uploadMutation = useMutation<
    { data: FileUploadResponse[]; isSuccess: boolean; message: string },
    Error,
    File[]
  >({
    mutationFn: async (files) => {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("files", file);
      });

      // Get token from localStorage
      const token = localStorage.getItem("accessToken");

      const response = await axios.post(
        `${PUBLIC_API_URL}/api/v1/file/upload-multiple`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          onUploadProgress: (progressEvent: AxiosProgressEvent) => {
            const percentage = progressEvent.total
              ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
              : 0;
            setUploadProgress({
              percentage,
              loaded: progressEvent.loaded,
              total: progressEvent.total || 0,
            });
          },
        }
      );

      return response.data;
    },
    onSuccess: () => {
      setUploadProgress({ percentage: 0, loaded: 0, total: 0 });
    },
    onError: () => {
      setUploadProgress({ percentage: 0, loaded: 0, total: 0 });
    },
  });

  return {
    uploadMultiple: uploadMutation.mutateAsync,
    uploadMultipleSync: uploadMutation.mutate,
    isUploading: uploadMutation.isPending,
    uploadProgress,
    error: uploadMutation.error,
    reset: uploadMutation.reset,
  };
}

/**
 * Hook for deleting a file by GUID
 */
export function useFileDelete() {
  return useMutation<{ isSuccess: boolean; message: string }, Error, string>({
    mutationFn: async (fileGuid) => {
      const token = localStorage.getItem("accessToken");

      const response = await axios.delete(
        `${PUBLIC_API_URL}/api/v1/file/${fileGuid}`,
        {
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );

      return response.data;
    },
  });
}

/**
 * Hook for downloading a file by GUID
 */
export function useFileDownload() {
  return useMutation<Blob, Error, string>({
    mutationFn: async (fileGuid) => {
      const response = await axios.get(
        `${PUBLIC_API_URL}/api/v1/file/${fileGuid}/download`,
        {
          responseType: "blob",
        }
      );

      return response.data;
    },
  });
}
