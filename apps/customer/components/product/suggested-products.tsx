"use client";

import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import ProductCard_02 from "../product/product-card-02";

interface SuggestedProductsProps {
  productId: string;
}

export function SuggestedProducts({ productId }: SuggestedProductsProps) {
  const [suggestedProducts, setSuggestedProducts] = useState<ProductDto[]>([]);
  const { useGet: getFeaturedProducts } = useApiService(
    "public/product/GetFeaturedProducts"
  );
  const { data: products } = getFeaturedProducts<ProductDto[]>();

  useEffect(() => {
    if (products) {
      // Filter out the current product from the suggestions
      const filteredProducts = products.filter(
        (p) => p.id.toString() !== productId
      );
      setSuggestedProducts(filteredProducts);
    }
  }, [products, productId]);

  const t = useTranslations("product");

  if (!suggestedProducts || suggestedProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-6 lg:py-8 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">
            {t("suggestedProducts")}
          </h2>
        </div>

        {/* Products Grid */}
        <div className="overflow-x-auto overflow-y-hidden scrollbar-hide scroll-smooth pb-4">
          <div className="flex gap-6 min-w-max px-1">
            {suggestedProducts.slice(0, 6).map((product) => {
              return (
                <div
                  key={product.id}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden w-[280px] md:w-[320px] flex-shrink-0"
                >
                  <ProductCard_02
                    id={product.id}
                    name={product.name}
                    vendorName={product.vendorName || "Unknown Vendor"}
                    productImage={product.productImage || "/placeholder.jpg"}
                    price={product.price}
                    salePrice={product.salePrice ?? 0}
                    discount={
                      product.salePrice
                        ? Math.round(
                            Math.abs(
                              ((product.price - product.salePrice) /
                                product.price) *
                                100
                            )
                          )
                        : undefined
                    }
                    isNew={product.isNew}
                    isFeatured={product.isFeatured}
                    rating={4.5}
                    reviewCount={(Math.floor(product.id * 7.5) % 100) + 10}
                    locale="en"
                    isInWishlist={false}
                    onToggleWishlist={(id) =>
                      console.log("Toggled wishlist for:", id)
                    }
                    onAddToCart={() => product.id}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
