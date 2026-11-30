"use client";

import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PlacementBanner } from "../common/placement-banner";
import ProductCard_04 from "../product/product-card-04";

interface CategoriesPageProps {
  locale: string;
}

interface CreateCartItemDto {
  cartId: number;
  productId: number;
  variantId: number;
  quantity: number;
  priceAtTime: number;
}

export default function DealsPage({ locale }: CategoriesPageProps) {
  const token = useAuthStore((state) => state.token);
  const router = useRouter();

  const [onSaleProduct, setOnSaleProduct] = useState<ProductDto[]>([]);
  const fetchOnSaleProduct = async (endpoint: string) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/v1/public/product/${endpoint}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}`);
      }
      return response.json();
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      return null;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [onSaleProducts] = await Promise.all([
          fetchOnSaleProduct("GetOnSaleProducts"),
        ]);
        if (onSaleProducts) setOnSaleProduct(onSaleProducts);
      } catch (err) {
        console.error(
          err instanceof Error ? err.message : "Failed to fetch data"
        );
      }
    };
    fetchData();
  }, []);

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <PlacementBanner placement="deals" />

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Top Picks on Sale
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't miss out your favorite items are now on sale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {onSaleProduct.map((product: any) => (
            <div
              key={product.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <ProductCard_04
                id={product.id}
                name={product.name}
                vendorName={product.vendorName || "Unknown Vendor"}
                productImage={product.productImage}
                price={product.price}
                salePrice={product.salePrice ?? 0}
                discount={
                  product.salePrice
                    ? Math.round(
                        ((product.price - product.salePrice) /
                          product.price) *
                          100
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
                tagText={true}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
