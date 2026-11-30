"use client";

import { ApiService } from "@lapsi/shared/api/client";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { AnyType } from "@lapsi/shared/types/any-type";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@lapsi/ui/blocks/form/form";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { cn } from "@lapsi/ui/lib/utils";
import { FileIcon, Image, Loader2, Upload, X } from "lucide-react";
import * as React from "react";
import {
  useFormContext,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { toast } from "sonner";

interface FileUploadResponse {
  fileGuid: string;
  fileName: string;
  contentType: string;
  size: number;
  uploadPath: string;
}

interface UploadedFileInfo {
  guid: string;
  fileName: string;
  size: number;
  contentType: string;
}

interface FileUploadFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  control?: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  helpText?: string;
  className?: string;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  allowedExtensions?: string;
  uploadEndpoint?: string;
}

export function FileUploadField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  required = false,
  helpText,
  className,
  disabled = false,
  accept,
  multiple = false,
  maxSize = 10 * 1024 * 1024, // 10MB default
  maxFiles = 5,
  allowedExtensions,
  uploadEndpoint = "/api/v1/File/upload",
  control,
}: FileUploadFieldProps<TFieldValues, TName>) {
  const form = useFormContext<TFieldValues>();
  const fieldControl = (control ?? form?.control) as Control<TFieldValues>;
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = React.useState(false);
  const [uploadedFiles, setUploadedFiles] = React.useState<UploadedFileInfo[]>(
    []
  );
  const api = new ApiService("File");
  const [uploading, setUploading] = React.useState(false);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const validateFile = (file: File) => {
    if (maxSize && file.size > maxSize) {
      return `File size exceeds ${formatFileSize(maxSize)}`;
    }

    if (allowedExtensions) {
      const fileExt = "." + file.name.split(".").pop()?.toLowerCase();
      const allowedExts = allowedExtensions.toLowerCase().split(",");
      if (!allowedExts.includes(fileExt)) {
        return `File type not allowed. Allowed types: ${allowedExtensions}`;
      }
    }

    return null;
  };

  const uploadFile = async (file: File): Promise<FileUploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.postForm(
      `${PUBLIC_API_URL}${uploadEndpoint}`,
      formData
    );

    console.log("Upload response:", response.data);

    // if (!response.ok) {
    //   throw new Error(`Upload failed: ${response.statusText}`);
    // }

    return response.data.data;
  };

  const handleFiles = async (
    files: FileList | null,
    onChange: (value: AnyType) => void
  ) => {
    if (!files || uploading) return;

    const filesArray = Array.from(files);
    const validFiles: File[] = [];
    const errors: string[] = [];

    // Validate files
    filesArray.forEach((file) => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    });

    // Check max files limit
    if (maxFiles && uploadedFiles.length + validFiles.length > maxFiles) {
      errors.push(`Maximum ${maxFiles} files allowed`);
      const allowedCount = maxFiles - uploadedFiles.length;
      validFiles.splice(allowedCount);
    }

    if (errors.length > 0) {
      toast.error("File validation errors: " + errors.join(", "));
      return;
    }

    if (validFiles.length === 0) return;

    setUploading(true);

    try {
      // Upload files to server
      const uploadPromises = validFiles.map(uploadFile);
      const uploadResults = await Promise.all(uploadPromises);

      // Convert to our format
      const newUploadedFiles: UploadedFileInfo[] = uploadResults.map(
        (result) => ({
          guid: result.fileGuid,
          fileName: result.fileName,
          size: result.size,
          contentType: result.contentType,
        })
      );

      const updatedFiles = multiple
        ? [...uploadedFiles, ...newUploadedFiles]
        : newUploadedFiles;

      setUploadedFiles(updatedFiles);

      // Update form field with GUIDs
      const fileGuids = updatedFiles.map((f) => f.guid);
      onChange(multiple ? fileGuids : fileGuids[0] || "");

      toast.success(`Successfully uploaded ${validFiles.length} file(s)`);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload files: " + (error as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const removeFile = (guid: string, onChange: (value: AnyType) => void) => {
    const updatedFiles = uploadedFiles.filter((f) => f.guid !== guid);
    setUploadedFiles(updatedFiles);

    const fileGuids = updatedFiles.map((f) => f.guid);
    onChange(multiple ? fileGuids : fileGuids[0] || "");
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragIn = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setDragActive(true);
    }
  };

  const handleDragOut = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent, onChange: (value: AnyType) => void) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files, onChange);
    }
  };

  const isImageFile = (contentType: string) =>
    contentType?.startsWith("image/");

  return (
    <FormField
      control={fieldControl}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && (
            <FormLabel>
              {label}
              {required && <span className="text-red-600 ml-1">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <div className="space-y-4">
              {/* File Input */}
              <Input
                ref={fileInputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                disabled={disabled || uploading}
                className="hidden"
                onChange={(e) => handleFiles(e.target.files, field.onChange)}
              />

              {/* Upload Area */}
              <div
                className={cn(
                  "border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer transition-colors",
                  dragActive && "border-blue-400 bg-blue-50",
                  (disabled || uploading) && "opacity-50 cursor-not-allowed"
                )}
                onClick={() =>
                  !disabled && !uploading && fileInputRef.current?.click()
                }
                onDragEnter={handleDragIn}
                onDragLeave={handleDragOut}
                onDragOver={handleDrag}
                onDrop={(e) => handleDrop(e, field.onChange)}
              >
                {uploading ? (
                  <>
                    <Loader2 className="mx-auto h-12 w-12 text-blue-600 animate-spin" />
                    <p className="mt-2 text-sm text-gray-600">
                      Uploading files...
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-600">
                      <span className="font-medium text-blue-600">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </p>
                    {accept && (
                      <p className="text-xs text-gray-500 mt-1">
                        Accepted files: {accept}
                      </p>
                    )}
                    {maxSize && (
                      <p className="text-xs text-gray-500">
                        Max size: {formatFileSize(maxSize)}
                      </p>
                    )}
                    {multiple && maxFiles && (
                      <p className="text-xs text-gray-500">
                        Max files: {maxFiles}
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* File Preview */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Uploaded files:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.guid}
                        className="flex items-center justify-between p-2 border border-gray-200 rounded-md"
                      >
                        <div className="flex items-center space-x-2 flex-1 min-w-0">
                          {isImageFile(file.contentType) ? (
                            <Image className="h-4 w-4 text-green-600" />
                          ) : (
                            <FileIcon className="h-4 w-4 text-gray-600" />
                          )}
                          <span className="text-sm truncate">
                            {file.fileName}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {formatFileSize(file.size)}
                          </Badge>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.guid, field.onChange)}
                          className="h-6 w-6 p-0"
                          disabled={uploading}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </FormControl>
          {helpText && <FormDescription>{helpText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
