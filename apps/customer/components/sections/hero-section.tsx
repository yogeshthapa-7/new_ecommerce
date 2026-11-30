"use client";
interface ImageViewerProps {
  placeholderUrl?: string;
}

import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { ApiService } from "@lapsi/shared/api/client";
import { Button } from "@lapsi/ui/components/button";
import {
  ArrowRight,
  HeadphonesIcon,
  Shield,
  Sparkles,
  Truck,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
const DEFAULT_PLACEHOLDER_URL = "/brokenimg.jpg";

export function HeroSection({
  placeholderUrl = DEFAULT_PLACEHOLDER_URL,
}: ImageViewerProps) {
  const t = useTranslations("homepage.hero");
  const locale = useLocale();
  const [featuredProduct, setFeaturedProduct] = useState<ProductDto[]>([]);

  const api = new ApiService();

  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      subtitle: "On orders over Rs. 2,000",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      subtitle: "100% secure transactions",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      subtitle: "Dedicated customer care",
    },
  ];
  useEffect(() => {
    api
      .get<ProductDto[]>("/public/product/GetFeaturedProducts")
      .then((data) => setFeaturedProduct(data))
      .catch((err) => toast.error(err.message));
  }, []);
  const handleImgError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.src = placeholderUrl;
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-red-100 to-red-50 dark:from-red-950/20 dark:via-red-900/20 dark:to-red-950/20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-400/10 rounded-full blur-3xl animate-spin"
          style={{ animationDuration: "20s" }}
        />
      </div>

      <div className="relative container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              New arrivals every day
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-red-600 via-red-700 to-red-600 bg-clip-text text-transparent">
                {t("title")}
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              {t("subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button size="lg" className="text-lg px-8 group" asChild>
                <Link href={`/${locale}/products`}>
                  {t("cta")}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8"
                asChild
              >
                <Link href={`/${locale}/categories`}>Browse Categories</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-white/20 backdrop-blur-sm"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{feature.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {feature.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image/Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 rounded-3xl p-8 lg:p-12">
              {/* Floating Product Cards */}
              <div className="grid grid-cols-2 gap-4">
                {featuredProduct.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    href={`/${locale}/products/${product.id}`}
                  >
                    <div key={product.id} className="">
                      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg transform -rotate-3 hover:rotate-0 transition-transform">
                        <div className="w-full h-24 ">
                          {product.productImage ? (
                            <Image
                              src={product.productImage}
                              alt={product.name}
                              width={40}
                              height={40}
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300  rounded-lg"
                              onError={handleImgError}
                            />
                          ) : (
                            <div className="w-full h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-lg mb-3 group-hover:scale-105 transition-transform duration-300"></div>
                          )}
                        </div>
                        <div className="text-sm font-semibold">
                          {product.name}
                        </div>
                        <div className="text-primary font-bold">
                          NPR {product.salePrice}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-red-400 rounded-full animate-bounce delay-300"></div>
              <div className="absolute top-1/2 -left-6 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
