"use client";
import { MainLayout } from "@/components/layout/main-layout";
import { CategoryDto } from "@lapsi/ecommerce-domain/models/category";
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useDebounce } from "@lapsi/shared/hooks/use-debounce";
import {
  buildProductFilters,
  getDefaultFilterState,
  ProductFilterState,
  serializeFilters,
} from "@lapsi/shared/utils/filter-builder";
import { useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import ProductCatalogClient from "./product-catalog-client";

interface CategoryProductsPageProps {
  locale: string;
  categorySlug: string;
  searchParams: { [key: string]: string | string[] | undefined };
}

interface Category {
  id: number;
  name: string;
}

const DEFAULT_PAGE_SIZE = 24;

export default function CategoryProductsPage({
  locale,
  categorySlug,
}: CategoryProductsPageProps) {
  const t = useTranslations();

  const [allCategory, setAllCategory] = useState<CategoryDto[]>([]);
  useEffect(() => {
    const fetchAllCategories = async () => {
      try {
        const response = await fetch(
          `${PUBLIC_API_URL}/api/v1/public/category/all`
        );
        if (!response.ok) {
          console.log("Failed to fetch category list");
        }
        const categories = await response.json();
        setAllCategory(categories);
      } catch (err) {
        console.error(
          err instanceof Error ? err.message : "Failed to fetch data"
        );
      }
    };
    fetchAllCategories();
  }, []);

  const [subCategories, setSubCategories] = useState<CategoryDto[]>([]);
  useEffect(() => {
    const fetchSubCategories = async () => {
      try {
        const response = await fetch(
          `${PUBLIC_API_URL}/api/v1/public/category/${categorySlug}/sub-categories`
        );
        if (!response.ok) {
          console.log("Failed to fetch product details");
        }
        const categories = await response.json();
        setSubCategories(categories);
      } catch (err) {
        console.error(
          err instanceof Error ? err.message : "Failed to fetch data"
        );
      }
    };
    fetchSubCategories();
  }, [categorySlug]);

  // Find the current category
  const category = allCategory.find((cat) => cat.slug === categorySlug);
  const categoryId = category?.id;

  // Filter state - pre-set categoryId when category is found
  const [filterState, setFilterState] = useState<ProductFilterState>(
    getDefaultFilterState()
  );
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>("id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Update categoryId filter when category loads
  useEffect(() => {
    if (categoryId) {
      setFilterState((prev) => ({ ...prev, categoryId }));
    }
  }, [categoryId]);

  // Debounce search
  const debouncedSearch = useDebounce(filterState.search || "", 300);

  // Build filter params
  const filterParams = useMemo(() => {
    const state = { ...filterState, search: debouncedSearch };
    return buildProductFilters(state);
  }, [filterState, debouncedSearch]);

  const filterData = useMemo(
    () => serializeFilters(filterParams),
    [filterParams]
  );

  // Fetch products with filters
  const { useGetPaginatedList: useGetProducts } = useApiService(
    "public/product/ProductByPagination"
  );

  const {
    data: productsResponse,
    isLoading,
    isFetching,
  } = useGetProducts<ProductDto>({
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    sortBy,
    sortDirection,
    filterData,
  });

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [
    debouncedSearch,
    filterState.categoryId,
    filterState.minPrice,
    filterState.maxPrice,
    filterState.inStockOnly,
    filterState.freeShippingOnly,
    sortBy,
    sortDirection,
  ]);

  // Categories for filter sidebar
  const categoriesForFilter: Category[] = useMemo(
    () => allCategory.map((cat) => ({ id: cat.id, name: cat.name })),
    [allCategory]
  );

  // Handlers
  const handleFilterChange = useCallback(
    (updates: Partial<ProductFilterState>) => {
      setFilterState((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const handleSortChange = useCallback(
    (newSortBy: string, newDirection: "asc" | "desc") => {
      setSortBy(newSortBy);
      setSortDirection(newDirection);
    },
    []
  );

  const handleClearFilters = useCallback(() => {
    // Keep the category filter when clearing
    setFilterState({ ...getDefaultFilterState(), categoryId });
  }, [categoryId]);

  if (allCategory.length === 0) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (!category) {
    notFound();
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <li>
              <a
                href="/"
                className="hover:text-gray-900 dark:hover:text-gray-100"
              >
                {t("navigation.home")}
              </a>
            </li>
            <li>/</li>
            <li>
              <a
                href="/products"
                className="hover:text-gray-900 dark:hover:text-gray-100"
              >
                Products
              </a>
            </li>
            <li>/</li>
            <li className="text-gray-900 dark:text-gray-100 font-medium">
              {category.name}
            </li>
          </ol>
        </nav>

        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {category.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t("products.category.meta.description", {
              category: category.name,
            })}
          </p>

          {/* Subcategories */}
          {subCategories && subCategories.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
                Shop by Subcategory
              </h2>
              <div className="flex flex-wrap gap-3">
                {subCategories.map((subcategory) => (
                  <a
                    key={subcategory.id}
                    href={`/products/category/${subcategory.slug}`}
                    className="inline-flex items-center px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    {subcategory.name}
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                      {/* ({subcategory.count}) */}
                      10
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Products */}
        <ProductCatalogClient
          products={productsResponse?.data ?? []}
          totalCount={productsResponse?.pagination?.totalCount ?? 0}
          currentPage={page}
          pageSize={DEFAULT_PAGE_SIZE}
          categories={categoriesForFilter}
          filterState={filterState}
          sortBy={sortBy}
          sortDirection={sortDirection}
          isLoading={isLoading || isFetching}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
          onPageChange={setPage}
          onClearFilters={handleClearFilters}
        />
      </div>
    </MainLayout>
  );
}
