"use client";

import { Button } from "@lapsi/ui/components/button";
import { cn } from "@lapsi/ui/lib/utils";
import { Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface LikeButtonProps {
  newsId: number;
  initialLikeCount: number;
  initialIsLiked?: boolean;
  className?: string;
  variant?: "default" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
}

export function LikeButton({
  newsId,
  initialLikeCount,
  initialIsLiked = false,
  className,
  variant = "ghost",
  size = "sm",
  showCount = true,
}: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleLike = async () => {
    setIsLoading(true);

    try {
      // Here you would typically call your API
      // const response = await fetch(`/api/news/${newsId}/like`, {
      //   method: isLiked ? 'DELETE' : 'POST',
      // });

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 300));

      const newIsLiked = !isLiked;
      const newLikeCount = newIsLiked ? likeCount + 1 : likeCount - 1;

      setIsLiked(newIsLiked);
      setLikeCount(newLikeCount);

      if (newIsLiked) {
        toast.success("समाचार मन पर्यो!");
      } else {
        toast.success("मन नपर्ने हटाइयो");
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
    <div className={cn("flex items-center gap-1", className)}>
      <Button
        variant={variant}
        size="sm"
        onClick={handleToggleLike}
        disabled={isLoading}
        className={cn(
          "transition-all duration-200",
          isLiked &&
            "text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-500",
          !showCount && buttonSize[size]
        )}
      >
        <Heart
          className={cn(
            iconSize[size],
            "transition-all duration-200",
            isLiked && "fill-current scale-110"
          )}
        />
        {showCount && (
          <span className={cn("ml-1 tabular-nums", isLiked && "font-medium")}>
            {likeCount}
          </span>
        )}
      </Button>
    </div>
  );
}
