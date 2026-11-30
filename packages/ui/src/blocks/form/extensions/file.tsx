"use client";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@lapsi/ui/blocks/form/form";
import { AnyType } from "@lapsi/shared/types/any-type";
import type { FileFormElementProps } from "@lapsi/ui/blocks/form/types";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { cn } from "@lapsi/ui/lib/utils";
import { FileIcon, Image, Upload, X } from "lucide-react";
import * as React from "react";
import {
  useFormContext,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

const FileFormElement = React.memo(
  <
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
    maxSize,
    maxFiles,
    dropzone = true,
    preview = true,
    inputClassName,
    control,
    ...props
  }: FileFormElementProps<TFieldValues, TName>) => {
    const form = useFormContext<TFieldValues>();
    const fieldControl = (control ?? form?.control) as Control<TFieldValues>;
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = React.useState(false);
    const [filesList, setFilesList] = React.useState<File[]>([]);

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
      return null;
    };

    const handleFiles = (
      files: FileList | null,
      onChange: (value: AnyType) => void
    ) => {
      if (!files) return;

      const filesArray = Array.from(files);
      const validFiles: File[] = [];
      const errors: string[] = [];

      filesArray.forEach((file) => {
        const error = validateFile(file);
        if (error) {
          errors.push(`${file.name}: ${error}`);
        } else {
          validFiles.push(file);
        }
      });

      if (maxFiles && validFiles.length > maxFiles) {
        errors.push(`Maximum ${maxFiles} files allowed`);
        validFiles.splice(maxFiles);
      }

      const newFilesList = multiple
        ? [...filesList, ...validFiles]
        : validFiles;
      setFilesList(newFilesList);
      onChange(multiple ? newFilesList : newFilesList[0] || null);

      if (errors.length > 0) {
        // You could show these errors via toast or form validation
        console.warn("File validation errors:", errors);
      }
    };

    const removeFile = (index: number, onChange: (value: AnyType) => void) => {
      const newFilesList = filesList.filter((_, i) => i !== index);
      setFilesList(newFilesList);
      onChange(multiple ? newFilesList : newFilesList[0] || null);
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

    const isImageFile = (file: File) => file?.type?.startsWith("image/");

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
                  disabled={disabled}
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files, field.onChange)}
                  {...props}
                />

                {/* Upload Area */}
                {dropzone ? (
                  <div
                    className={cn(
                      "border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer transition-colors",
                      dragActive && "border-blue-400 bg-blue-50",
                      disabled && "opacity-50 cursor-not-allowed",
                      inputClassName
                    )}
                    onClick={() => !disabled && fileInputRef.current?.click()}
                    onDragEnter={handleDragIn}
                    onDragLeave={handleDragOut}
                    onDragOver={handleDrag}
                    onDrop={(e) => handleDrop(e, field.onChange)}
                  >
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
                  </div>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={disabled}
                    className={inputClassName}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    {multiple ? "Choose Files" : "Choose File"}
                  </Button>
                )}

                {/* File Preview */}
                {preview && filesList.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Selected files:</p>
                    <div className="grid grid-cols-1 gap-2">
                      {filesList.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 border border-gray-200 rounded-md"
                        >
                          <div className="flex items-center space-x-2 flex-1 min-w-0">
                            {isImageFile(file) ? (
                              <Image className="h-4 w-4 text-green-600" />
                            ) : (
                              <FileIcon className="h-4 w-4 text-gray-600" />
                            )}
                            <span className="text-sm truncate">
                              {file.name}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {formatFileSize(file.size)}
                            </Badge>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(index, field.onChange)}
                            className="h-6 w-6 p-0"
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
);

FileFormElement.displayName = "FileFormElement";

export { FileFormElement };
export type { FileFormElementProps };
