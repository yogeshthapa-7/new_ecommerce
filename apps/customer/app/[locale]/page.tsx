"use client";

import { CategorySection } from "@/components/sections/category-section";
import { HeroSection } from "@/components/sections/hero-section";
import { NewProducts } from "@/components/sections/new-products";
import { PopularSearches } from "@/components/sections/popular-searches";
import { CategoryListDto } from "@lapsi/ecommerce-domain/models/category";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import Banner_08 from "@lapsi/ui/blocks/banners/banner-08";
import { MainLayout } from "../../components/layout/main-layout";
import { FeaturedProducts } from "../../components/sections/featured-products";
import { PromoBanner } from "../../components/sections/promo-banner";

export default function HomePage() {
  const { useGetPaginatedList: useGetCategories } =
    useApiService("public/category");
  const { data: categoriesData } = useGetCategories<CategoryListDto>({
    page: 1,
    pageSize: 20,
  });

  return (
    <MainLayout>
      <div className="my-2">
        <Banner_08 variant="danger" />
      </div>
      <HeroSection />
      <CategorySection />
      <PopularSearches categories={categoriesData?.data} />
      <FeaturedProducts />
      <NewProducts />
      <PromoBanner />
    </MainLayout>
  );
}
