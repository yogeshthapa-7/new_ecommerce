"use client";

import PriceFormatSale from "@/components/product/price-format-sale";
import StarRating_Fractions from "@/components/product/star-rating-fractions";
import { Badge } from "@lapsi/ui/components";
import { Button } from "@lapsi/ui/components/button";
import { Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAddToCartHandler } from "../pages/cart-logic";

const DEFAULT_IMAGE_URL =
  "https://raw.githubusercontent.com/stackzero-labs/ui/refs/heads/main/public/placeholders/headphone-1.jpg";

interface ProductCard_04Props {
  id: number | string;
  name: string;
  vendorName?: string;
  productImage?: string;
  price: number;
  salePrice?: number;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isOnSale?: boolean;
  rating?: number;
  reviewCount?: number;
  locale?: string;
  onAddToCart?: (id: number | string) => void;
  onToggleWishlist?: (id: number | string) => void;
  onBuyNow?: () => void;
  isInWishlist?: boolean;
  tagText?: boolean;
}

function ProductCard_04({
  id,
  name,
  vendorName = "Unknown Vendor",
  productImage = DEFAULT_IMAGE_URL,
  price,
  salePrice,
  discount,
  isNew = false,
  isFeatured = false,
  isOnSale = true,
  rating = 0,
  reviewCount = 0,
  locale = "en",
  onAddToCart = () => {},
  onToggleWishlist = () => {},
  onBuyNow = () => {},
  isInWishlist = false,
  tagText = false,
}: ProductCard_04Props) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const handleAdd = useAddToCartHandler();
  return (
    <div
      onClick={() => router.push(`/${locale}/products/${id}`)}
      className="h-full group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badge */}
      {tagText ? (
        <div className="absolute top-2 left-2 z-10">
          <span className="relative inline-block rounded-full bg-gradient-to-r from-red-500 to-red-700 px-2.5 py-1 text-[0.65rem] font-semibold text-white">
            ON SALE
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            </span>
          </span>
        </div>
      ):
      <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {isNew && (
            <Badge className="bg-green-500 hover:bg-green-600">New</Badge>
          )}
          {discount && <Badge variant="destructive">-{discount}%</Badge>}
          {isFeatured && (
            <Badge className="bg-blue-500 hover:bg-blue-600">Featured</Badge>
          )}
        </div>
      }
       

      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={productImage}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Wishlist Button */}
        <button
          onClick={() => onToggleWishlist(id)}
          className="absolute top-2 right-2 w-7 h-7 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 transition-colors"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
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

      <div className="flex flex-1 flex-col gap-2 p-3">
        <div>
          {/* Vendor */}
          <p className="text-[0.65rem] text-muted-foreground mb-0.5">
            by {vendorName}
          </p>
          <h3 className="mb-1 text-sm font-semibold tracking-tight text-gray-900 dark:text-gray-100 line-clamp-1">
            {name}
          </h3>

          <div className="flex items-center">
            <StarRating_Fractions
              value={rating}
              readOnly
              iconSize={14}
              color="#f59e0b"
            />
            <span className="ml-1.5 text-[0.65rem] text-gray-600 dark:text-gray-400">
              {rating} ({reviewCount})
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="mt-0.5">
          <PriceFormatSale
            originalPrice={price}
            salePrice={salePrice}
            showSavePercentage
            className="text-sm font-semibold text-gray-600 dark:text-gray-300"
            classNameSalePrice="text-lg font-bold text-red-600 dark:text-red-400"
            classNameSalePercentage="rounded-sm bg-green-500/50 p-1 text-[0.65rem] font-medium text-white"
          />
        </div>

        {/* Buttons */}
        <div className="mt-1 flex flex-col gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="w-full h-8 text-xs border-gray-300 bg-white text-gray-800 transition-all duration-200 hover:border-red-500 hover:bg-red-50 hover:text-red-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-red-500 dark:hover:bg-gray-700 cursor-pointer"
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
            Add to cart
          </Button>
          <Button
            onClick={onBuyNow}
            size="sm"
            className="w-full h-8 text-xs bg-gradient-to-r from-red-500 to-red-700 text-white transition-all hover:from-red-600 hover:to-red-800"
          >
            Buy now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard_04;
export type { ProductCard_04Props };

