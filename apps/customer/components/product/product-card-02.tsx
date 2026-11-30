"use client";

import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAddToCartHandler } from "../pages/cart-logic";

interface ProductCardProps {
  id: number | string;
  name: string;
  vendorName?: string;
  productImage?: string;
  price: number;
  salePrice?: number;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  rating?: number;
  reviewCount?: number;
  locale?: string;
  onAddToCart?: (id: number | string) => void;
  onToggleWishlist?: (id: number | string) => void;
  isInWishlist?: boolean;
}

const DEFAULT_IMAGE_URL =
  "https://raw.githubusercontent.com/stackzero-labs/ui/refs/heads/main/public/placeholders/headphone-1.jpg";

export default function ProductCard_02({
  id,
  name,
  vendorName = "Unknown Vendor",
  productImage = DEFAULT_IMAGE_URL,
  price,
  salePrice,
  discount,
  isNew = false,
  isFeatured = false,
  rating = 0,
  reviewCount = 0,
  locale = "en",
  onAddToCart = () => {},
  onToggleWishlist = () => {},
  isInWishlist = false,
}: ProductCardProps) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(productImage);
  const handleAdd = useAddToCartHandler();

  useEffect(() => {
    setImgSrc(productImage);
  }, [productImage]);

  const formatPrice = (price: number) => {
    const formattedNumber = price.toLocaleString("en-US");

    if (locale === "ne") {
      return `नेरू ${formattedNumber}`;
    } else if (locale === "hi") {
      return `₹ ${formattedNumber}`;
    } else {
      return `NPR ${formattedNumber}`;
    }
  };

  return (
    <div
      onClick={() => router.replace(`/${locale}/products/${id}`)}
      className="group h-full border rounded-xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={imgSrc}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setImgSrc("/brokenimg.jpg")}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <Badge className="bg-green-500 hover:bg-green-600">New</Badge>
          )}
          {discount && <Badge variant="destructive">-{discount}%</Badge>}
          {isFeatured && (
            <Badge className="bg-blue-500 hover:bg-blue-600">Featured</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => onToggleWishlist(id)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isInWishlist
                ? "text-red-500 fill-red-500"
                : "text-gray-600 dark:text-gray-400"
            }`}
          />
        </button>

        {/* Quick Actions */}
        <div
          className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <Button
            size="sm"
            className="bg-white text-black hover:bg-gray-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleAdd({
                id,
                variantId: 2,
                salePrice: salePrice ?? price,
                name,
              });
            }}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Vendor */}
        <p className="text-xs text-muted-foreground mb-1 truncate">by {vendorName}</p>

        {/* Product Name - Fixed height for 2 lines */}
        <h3 className="font-semibold text-sm mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
          {name}
        </h3>

        {/* Rating - Fixed height to maintain consistent spacing */}
        <div className="flex items-center gap-1 mb-2 text-xs text-muted-foreground min-h-[1.25rem]">
          {rating > 0 && (
            <>
              ⭐ {rating.toFixed(1)} ({reviewCount})
            </>
          )}
        </div>

        {/* Spacer to push price and button to bottom */}
        <div className="flex-1"></div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          {/* Current / Selling Price */}
          <span className="font-bold text-primary">
            {formatPrice(salePrice ?? price)}
          </span>

          {salePrice && price > salePrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(price)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          size="sm"
          className="w-full cursor-pointer bg-red-600 hover:bg-red-700 text-white"
          onClick={(e) => {
            e.stopPropagation();
            handleAdd({
              id,
              variantId: 2,
              salePrice: salePrice ?? price,
              name,
            });
          }}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export type { ProductCardProps };

