"use client";

import PriceFormat from "@/components/product/price-format-basic";

import ImageViewer from "@/components/product/image-viewer-basic";
import StarRating_Fractions from "@/components/product/star-rating-fractions";
import { Button } from "@lapsi/ui/components/button";
import { Expand } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAddToCartHandler } from "../pages/cart-logic";

const DEFAULT_IMAGE_URL =
  "https://raw.githubusercontent.com/stackzero-labs/ui/refs/heads/main/public/placeholders/headphone-1.jpg";

interface ProductCardProps {
  imageUrl?: string;
  discount?: string | null;
  name?: string;
  description?: string;
  salePrice?: number;
  prefix?: string;
  rating?: number;
  reviewCount?: number;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  freeShipping?: boolean;
  //id?: string;
  id?: number;
}

function ProductCard_01({
  description = "Premium noise-cancelling headphones with surround sound technology and high comfort",
  discount = "20% OFF",
  freeShipping = true,
  imageUrl = DEFAULT_IMAGE_URL,
  onAddToCart = () => {},
  onBuyNow = () => {},
  prefix = "$",
  salePrice = 98.96,
  rating = 4.7,
  reviewCount = 65,
  name = "Wireless headset",
  //id = "default",
  id = 0,
}: ProductCardProps = {}) {
  const router = useRouter();
  const handleAdd = useAddToCartHandler();
  const [imageView, setImageView] = useState(false);
  return (
    <div
      onClick={() => router.push(`/en/products/${id}`)}
      className="group relative flex flex-col h-full w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 cursor-pointer"
    >
      {/* Image section with background and dynamic glow effect */}
      <div className="relative overflow-hidden bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30">
        {discount && (
          <div className="absolute top-3 left-3 z-10">
            <span className="relative inline-block rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 px-3 py-1.5 text-xs font-bold text-white">
              {discount}
            </span>
          </div>
        )}

        {/* Glow effect */}
        <div className="absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 transform rounded-full bg-teal-500/20 blur-3xl"></div>

        <div className="relative transition-transform duration-500 group-hover:scale-105 h-[200px] w-full flex items-center justify-center">
          <img
            src={imageUrl}
            className="h-full w-full rounded-lg object-cover"
          />
        </div>
        <button
          className="absolute bottom-0 right-0 m-2 bg-white p-1 rounded cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setImageView(true);
          }}
        >
          <Expand className="h-4 w-5 dark:text-black" />
        </button>
        {/* IMAGE VIEWER */}

        <ImageViewer
          imageUrl={imageUrl}
          open={imageView}
          onOpenChange={setImageView}
        />
      </div>

      {/* Content section */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="mb-1.5 text-xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            {name}
          </h3>
          <div className="mb-2 flex items-center">
            <StarRating_Fractions
              value={rating}
              maxStars={5}
              readOnly
              iconSize={16}
              color="#0d9488"
              //id={id}
            />
            <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">
              {rating} ({reviewCount} reviews)
            </span>
          </div>

          <p className="mb-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>

        {/* Price and shipping info */}
        <div className="mt-auto flex flex-col">
          <PriceFormat
            prefix={prefix}
            value={salePrice}
            className="text-2xl font-bold text-teal-700 dark:text-teal-400"
          />

          {freeShipping && (
            <p className="mt-1 inline-flex items-center text-sm text-green-600 dark:text-green-400">
              <svg
                className="mr-1 h-4 w-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
              Free Shipping
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-3 flex flex-col gap-2">
          <Button
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              handleAdd({
                id,
                variantId: 2,
                salePrice: salePrice,
                name,
              });
            }}
            className="w-full border-gray-300 bg-white text-gray-800 transition-all duration-200 hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-teal-500 dark:hover:bg-gray-700 cursor-pointer"
          >
            Add to cart
          </Button>
          <Button
            onClick={onBuyNow}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white transition-all hover:from-teal-700 hover:to-cyan-700"
          >
            Buy now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard_01;
export type { ProductCardProps };
