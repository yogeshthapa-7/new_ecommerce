"use client";

import { Button } from "@lapsi/ui/components/button";
import { cn } from "@lapsi/ui/lib/utils";
import { Bookmark } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface SaveButtonProps {
  newsId: number;
  initialIsSaved?: boolean;
  className?: string;
  variant?: "default" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function SaveButton({
  newsId,
  initialIsSaved = false,
  className,
  variant = "ghost",
  size = "sm",
  showText = false,
}: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleSave = async () => {
    setIsLoading(true);

    try {
      // Here you would typically call your API
      // const response = await fetch(`/api/news/${newsId}/save`, {
      //   method: isSaved ? 'DELETE' : 'POST',
      // });

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 300));

      const newIsSaved = !isSaved;
      setIsSaved(newIsSaved);

      if (newIsSaved) {
        toast.success("समाचार सुरक्षित गरियो!");
      } else {
        toast.success("सुरक्षित सूचीबाट हटाइयो");
      }
    } catch (error) {
      toast.error("त्रुटि भयो, पुनः प्रयास गर्नुहोस्");
    } finally {
      setIsLoading(false);
    }
  };

  const buttonSize = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const iconSize = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <Button
      variant={variant}
      size={showText ? "sm" : "sm"}
      onClick={handleToggleSave}
      disabled={isLoading}
      className={cn(
        "transition-all duration-200",
        isSaved &&
          "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500",
        !showText && buttonSize[size],
        className
      )}
    >
      <Bookmark
        className={cn(
          iconSize[size],
          "transition-all duration-200",
          isSaved && "fill-current"
        )}
      />
      {showText && (
        <span className="ml-1">
          {isSaved ? "सुरक्षित गरिएको" : "सुरक्षित गर्नुहोस्"}
        </span>
      )}
    </Button>
  );
}
