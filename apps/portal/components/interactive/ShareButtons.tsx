"use client";

import { Button } from "@lapsi/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@lapsi/ui/components/dropdown-menu";
import { cn } from "@lapsi/ui/lib/utils";
import { Copy, Facebook, MessageCircle, Share2, Twitter } from "lucide-react";
import { toast } from "sonner";

interface ShareButtonsProps {
  title: string;
  url: string;
  className?: string;
  variant?: "dropdown" | "inline";
  showText?: boolean;
}

export function ShareButtons({
  title,
  url,
  className,
  variant = "dropdown",
  showText = false,
}: ShareButtonsProps) {
  const shareData = {
    title,
    url: `${typeof window !== "undefined" ? window.location.origin : ""}${url}`,
    text: `${title} - Abhiyan News Portal`,
  };

  const handleShare = async (platform: string) => {
    const encodedTitle = encodeURIComponent(shareData.title);
    const encodedUrl = encodeURIComponent(shareData.url);
    const encodedText = encodeURIComponent(shareData.text);

    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
        break;
      case "copy":
        try {
          await navigator.clipboard.writeText(shareData.url);
          toast.success("Link copied to clipboard!");
        } catch (err) {
          toast.error("Failed to copy link");
        }
        return;
      case "native":
        if (navigator.share) {
          try {
            await navigator.share(shareData);
          } catch (err) {
            toast.error("Failed to share");
          }
        } else {
          toast.error("Web Share API not supported");
        }
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
    }
  };

  if (variant === "inline") {
    return (
      <div className={cn("flex items-center gap-2 flex-wrap", className)}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare("facebook")}
          className="text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
        >
          <Facebook className="h-4 w-4" />
          {showText && <span className="ml-1">Facebook</span>}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare("twitter")}
          className="text-blue-400 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-900/20"
        >
          <Twitter className="h-4 w-4" />
          {showText && <span className="ml-1">Twitter</span>}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare("whatsapp")}
          className="text-green-600 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20"
        >
          <MessageCircle className="h-4 w-4" />
          {showText && <span className="ml-1">WhatsApp</span>}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare("copy")}
          className="text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700"
        >
          <Copy className="h-4 w-4" />
          {showText && <span className="ml-1">Copy</span>}
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className={cn("gap-2", className)}>
          <Share2 className="h-4 w-4" />
          {showText && "Share"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem
          onClick={() => handleShare("facebook")}
          className="gap-2 text-blue-600 dark:text-blue-400"
        >
          <Facebook className="h-4 w-4" />
          Facebook मा साझा गर्नुहोस्
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleShare("twitter")}
          className="gap-2 text-blue-400 dark:text-blue-300"
        >
          <Twitter className="h-4 w-4" />
          Twitter मा साझा गर्नुहोस्
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleShare("whatsapp")}
          className="gap-2 text-green-600 dark:text-green-400"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp मा साझा गर्नुहोस्
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleShare("copy")}
          className="gap-2 text-gray-600 dark:text-gray-400"
        >
          <Copy className="h-4 w-4" />
          Link कपी गर्नुहोस्
        </DropdownMenuItem>

        {
          <DropdownMenuItem
            onClick={() => handleShare("native")}
            className="gap-2 text-gray-600 dark:text-gray-400"
          >
            <Share2 className="h-4 w-4" />
            थप साझा गर्ने विकल्पहरू
          </DropdownMenuItem>
        }
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
