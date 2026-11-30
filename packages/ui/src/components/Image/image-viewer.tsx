"use client";

import { AnyType } from "@lapsi/shared/types/any-type";
import { cn } from "@lapsi/ui/lib/utils";
import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface SafeImageProps
  extends Omit<ImageProps, "onError" | "onLoad" | "src"> {
  fallbackSrc?: string;
  showError?: boolean;
  divClassName?: string;
  className?: string;
  imageGuid?: string;
  src?: string;
}

export default function ImageViewer({
  src,
  alt,
  fallbackSrc = "/placeholder-image.jpg",
  showError = false,
  divClassName,
  imageGuid,
  ...props
}: SafeImageProps) {
  let imageLink = src;
  if (imageGuid)
    imageLink = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/file/${imageGuid}/download`;
  const [imgSrc, setImgSrc] = useState(imageLink);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (!imageLink) return null;

  const handleError = (e: any) => {
    console.log('e', e);
    console.error("Image failed to load:", imgSrc);
    setHasError(true);
    setIsLoading(false);

    // Try fallback image
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  // For development debugging
  if (process.env.NODE_ENV === "development") {
    console.log("SafeImage rendering:", { src: imgSrc, hasError, isLoading });
  }

  //   if (isLoading) {
  //     return (
  //       <div className={cn("relative overflow-hidden", className)}>
  //         <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
  //           <span className="text-gray-400 text-sm">Loading...</span>
  //         </div>
  //       </div>
  //     );
  //   }
  if (hasError && showError) {
    return (
      <div className={cn("relative overflow-hidden", divClassName)}>
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <span className="text-gray-500 text-sm">Failed to load image</span>
        </div>
      </div>
    );
  }
  if (hasError) return;

  return (
    <div className={divClassName}>
      <Image
        src={imgSrc!}
        alt={alt}
        onError={handleError}
        onLoad={handleLoad}
        className={cn(
          "transition-opacity duration-300 object-cover",
          isLoading ? "opacity-0" : "opacity-100"
        )}
        {...props}
      />
    </div>
  );
}

// Usage example:
export function ProductImage({ product }: { product: AnyType }) {
  return (
    <ImageViewer
      src={`${process.env.NEXT_PUBLIC_API_URL}/api/images/products/${product.id}.jpg`}
      alt={product.name}
      width={300}
      height={300}
      fallbackSrc="/placeholder-product.jpg"
      showError={true}
      className="rounded-lg"
    />
  );
}
