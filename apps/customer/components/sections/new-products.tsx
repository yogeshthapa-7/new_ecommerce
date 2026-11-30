"use client";

import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useWishlistStore } from "../../lib/stores/wishlist-store";
import ProductCard_02 from "../product/product-card-02";

interface CreateCartItemDto {
  cartId: number;
  productId: number;
  variantId: number;
  quantity: number;
  priceAtTime: number;
}

export function NewProducts() {
  const [newProduct, setNewProduct] = useState<ProductDto[]>([]);
  const fetchNewProduct = async (endpoint: string) => {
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
        const [newProducts] = await Promise.all([
          fetchNewProduct("GetNewProducts"),
        ]);
        if (newProducts) setNewProduct(newProducts);
      } catch (err) {
        console.error(
          err instanceof Error ? err.message : "Failed to fetch data"
        );
      }
    };
    fetchData();
  }, []);

  const t = useTranslations("homepage.new");
  const locale = useLocale();
  //const addToCart = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);
  const token = useAuthStore((state) => state.token);
  const router = useRouter();

  const { useCreate: useCreateCart } = useApiService(
    "CartItem/AddUpdateCartItem"
  );
  const addToCart = useCreateCart<CreateCartItemDto>({
    onSuccess: (data) => {
      toast.success("Cart Item Added!");
    },
    onError: (error) => {
      console.error("Error adding to cart:", error);
      toast.error("Failed To Add");
    },
  });

  return (
    <section className="py-6 lg:py-8 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">{t("title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {t("subtitle")}
          </p>
        </div>

        {/* Products Grid */}
        <div className="overflow-x-auto overflow-y-hidden scrollbar-hide scroll-smooth pb-4 -mx-4 px-4">
          <div className="flex gap-4 min-w-max">
            {newProduct.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px] lg:w-[240px]"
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
                  reviewCount={100}
                  locale="en"
                  isInWishlist={false}
                  onToggleWishlist={(id) =>
                    console.log("Toggled wishlist for:", id)
                  }
                  onAddToCart={() => product.id}
                />
              </div>
            ))}

            {/* View All Products Card */}
            <Link
              href={`/${locale}/products`}
              className="flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px] lg:w-[240px]"
            >
              <div className="h-full border rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col items-center justify-center p-4 min-h-[400px] group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-base font-bold text-center mb-2">
                  {t("viewAll")}
                </h3>
                <p className="text-xs text-muted-foreground text-center">
                  {t("viewAllDescription")}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
