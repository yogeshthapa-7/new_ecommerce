"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@lapsi/ui/components/avatar";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent } from "@lapsi/ui/components/card";
import { Building2, Camera, Upload, User, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

interface ProfilePictureUploadProps {
  onImageUpload: (imageUrl: string) => void;
  currentImage?: string;
  memberType: "INDIVIDUAL" | "ORGANIZATION";
  name?: string;
}

export function ProfilePictureUpload({
  onImageUpload,
  currentImage,
  memberType,
  name = "",
}: ProfilePictureUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    currentImage || null
  );
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback(
    async (file: File) => {
      // Validate file type
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        toast.error(
          "कृपया JPG, PNG, वा WebP फारम्याटको फाइल मात्र अपलोड गर्नुहोस्"
        );
        return;
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024;
      if (file.size > maxSize) {
        toast.error("फाइलको साइज ५MB भन्दा कम हुनुपर्छ");
        return;
      }

      setIsUploading(true);

      try {
        // Create preview URL
        const preview = URL.createObjectURL(file);
        setPreviewUrl(preview);

        // In a real application, you would upload to your server/cloud storage here
        // For demo purposes, we'll simulate an upload and generate a UUID
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const mockImageId = `img-${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;

        onImageUpload(mockImageId);

        toast.success("तस्विर सफलतापूर्वक अपलोड भयो!");
      } catch (error) {
        toast.error("तस्विर अपलोड गर्न सकेन। कृपया फेरि प्रयास गर्नुहोस्।");
        setPreviewUrl(null);
      } finally {
        setIsUploading(false);
      }
    },
    [onImageUpload]
  );

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const removeImage = () => {
    setPreviewUrl(null);
    onImageUpload("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarIcon = () => {
    return memberType === "INDIVIDUAL" ? (
      <User className="h-12 w-12 text-gray-400" />
    ) : (
      <Building2 className="h-12 w-12 text-gray-400" />
    );
  };

  return (
    <Card className="border-dashed border-2 border-gray-300 hover:border-red-400 transition-colors">
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4">
          {/* Avatar Preview */}
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarImage src={previewUrl || currentImage} alt="Profile" />
              <AvatarFallback className="text-lg bg-gradient-to-br from-red-100 to-blue-100">
                {previewUrl || currentImage
                  ? name
                    ? getInitials(name)
                    : getAvatarIcon()
                  : getAvatarIcon()}
              </AvatarFallback>
            </Avatar>

            {/* Remove Button */}
            {(previewUrl || currentImage) && !isUploading && (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                onClick={removeImage}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>

          {/* Upload Area */}
          <div
            className="w-full border-2 border-dashed group border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-red-400 hover:bg-red-50/50 transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={triggerFileInput}
          >
            {isUploading ? (
              <div className="space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
                <p className="text-sm text-gray-600">अपलोड गर्दै...</p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-center">
                  <div className="rounded-full bg-red-100 p-3">
                    <Camera className="h-6 w-6 text-red-600" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-400 dark:group-hover:text-black ">
                    {memberType === "INDIVIDUAL"
                      ? "प्रोफाइल फोटो अपलोड गर्नुहोस्"
                      : // : "संस्थाको लोगो अपलोड गर्नुहोस्"}
                        memberType === "ORGANIZATION" &&
                          name === "licenseDocumentation"
                        ? "संस्थाको कागजात अपलोड गर्नुहोस्"
                        : "संस्थाको लोगो अपलोड गर्नुहोस्"}
                  </p>
                  <p className="text-xs text-gray-500 dark:group-hover:text-black ">
                    फाइल तान्नुहोस् वा क्लिक गर्नुहोस् / Drag file or click to
                    upload
                  </p>
                  <p className="text-xs text-gray-400  dark:group-hover:text-black">
                    JPG, PNG, WebP (Max 5MB)
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Upload Button */}
          <Button
            type="button"
            variant="outline"
            onClick={triggerFileInput}
            disabled={isUploading}
            className="w-full"
          >
            <Upload className="h-4 w-4 mr-2" />
            {memberType === "INDIVIDUAL"
              ? "प्रोफाइल फोटो छान्नुहोस्"
              : memberType === "ORGANIZATION" && name === "licenseDocumentation"
                ? "कागजात छान्नुहोस्"
                : "लोगो छान्नुहोस्"}
          </Button>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </CardContent>
    </Card>
  );
}
