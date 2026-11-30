"use client";

import { Button } from "@lapsi/ui/components/button";
import { useTranslations } from "next-intl";
import PriceFormat from "./price-format-basic";
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { useAddToCartHandler } from "../pages/cart-logic";

interface StickyAddToCartBarProps {
  product: ProductDto;
  quantity: number;
  selectedVariant: string;
}

export function StickyAddToCartBar({
  product,
  quantity,
  selectedVariant,
}: StickyAddToCartBarProps) {
  const t = useTranslations("product");
  const handleAdd = useAddToCartHandler();

  const handleBuyNow = () => {
    // TODO: Implement buy now functionality
    console.log("Buy now:", { product, quantity, variant: selectedVariant });
  };

  const currentPrice = product.salePrice || product.price;

  return (
    <div className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 shadow-lg z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={product.productImage || "/placeholder.jpg"}
            alt={product.name}
            className="w-12 h-12 object-cover rounded-md"
          />
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              {product.name}
            </h3>
            <PriceFormat
              prefix="Rs. "
              value={currentPrice}
              className="text-lg font-bold text-gray-900 dark:text-gray-100"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAdd({
                id: product.id,
                variantId: 2,
                salePrice: product.salePrice,
                name: product.name,
              });
            }}
            disabled={product.quantity === 0}
            className="w-full"
            size="lg"
          >
            {t("addToCart")}
          </Button>
          <Button
            onClick={handleBuyNow}
            disabled={product.quantity === 0}
            variant="outline"
            className="w-full"
            size="lg"
          >
            {t("buyNow")}
          </Button>
        </div>
      </div>
    </div>
  );
}
