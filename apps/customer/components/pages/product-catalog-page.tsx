"use client";
import { MainLayout } from "@/components/layout/main-layout";
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useDebounce } from "@lapsi/shared/hooks/use-debounce";
import {
  buildProductFilters,
  getDefaultFilterState,
  parseFilterStateFromUrl,
  ProductFilterState,
  serializeFilters,
  DEFAULT_MAX_PRICE,
} from "@lapsi/shared/utils/filter-builder";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";
import ProductCatalogClient from "./product-catalog-client";

interface ProductCatalogPageProps {
  locale: string;
  searchParams: { [key: string]: string | string[] | undefined };
}

interface Category {
  id: number;
  name: string;
}

const DEFAULT_PAGE_SIZE = 24;

export default function ProductCatalogPage({
  locale,
  searchParams,
}: ProductCatalogPageProps) {
  const t = useTranslations();

  // Parse initial filter state from URL
  const initialFilterState = useMemo(
    () => parseFilterStateFromUrl(searchParams),
    [searchParams]
  );

  // Filter state
  const [filterState, setFilterState] =
    useState<ProductFilterState>(initialFilterState);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>(
    (searchParams.sort as string) || "id"
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Debounce search to avoid too many API calls (300ms delay)
  const debouncedSearch = useDebounce(filterState.search || "", 300);

  // Build filter params with debounced search
  const filterParams = useMemo(() => {
    const state = { ...filterState, search: debouncedSearch };
    return buildProductFilters(state);
  }, [filterState, debouncedSearch]);

  // Serialize filters for API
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

  // Categories
  const [allCategories, setAllCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchAllCategories = async () => {
      try {
        const response = await fetch(
          `${PUBLIC_API_URL}/api/v1/public/category/all`
        );
        if (response.ok) {
          const categories = await response.json();
          setAllCategories(categories);
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchAllCategories();
  }, []);

  // Reset to page 1 when filters change (but not when search is typing)
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filterState.categoryId, filterState.minPrice, filterState.maxPrice,
      filterState.inStockOnly, filterState.freeShippingOnly, sortBy, sortDirection]);

  // Handler for filter changes
  const handleFilterChange = useCallback(
    (updates: Partial<ProductFilterState>) => {
      setFilterState((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  // Handler for sort changes
  const handleSortChange = useCallback(
    (newSortBy: string, newDirection: "asc" | "desc") => {
      setSortBy(newSortBy);
      setSortDirection(newDirection);
    },
    []
  );

  // Handler for clearing all filters
  const handleClearFilters = useCallback(() => {
    setFilterState(getDefaultFilterState());
  }, []);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {t("products.catalog.title")}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t("products.catalog.subtitle")}
          </p>
        </div>

        <ProductCatalogClient
          products={productsResponse?.data ?? []}
          totalCount={productsResponse?.pagination?.totalCount ?? 0}
          currentPage={page}
          pageSize={DEFAULT_PAGE_SIZE}
          categories={allCategories}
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
