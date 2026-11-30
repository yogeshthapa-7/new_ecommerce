import { FilterParams } from "../api/client";

/**
 * State interface for product filters in the customer portal
 */
export interface ProductFilterState {
  search?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  freeShippingOnly?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  isOnSale?: boolean;
}

/**
 * Default max price for the price slider
 */
export const DEFAULT_MAX_PRICE = 50000;

/**
 * Free shipping threshold (Rs. 2000 in Nepal)
 */
export const FREE_SHIPPING_THRESHOLD = 2000;

/**
 * Builds filter parameters array from UI filter state
 * @param state - Current filter state from UI
 * @returns Array of FilterParams to send to API
 */
export function buildProductFilters(state: ProductFilterState): FilterParams[] {
  const filters: FilterParams[] = [];

  // Search filter - searches product name
  if (state.search && state.search.trim()) {
    filters.push({
      key: "name",
      operator: "contains",
      value: state.search.trim(),
    });
  }

  // Category filter
  if (state.categoryId && state.categoryId > 0) {
    filters.push({
      key: "categoryId",
      operator: "equals",
      value: state.categoryId.toString(),
    });
  }

  // Price range filter (using between operator)
  const minPrice = state.minPrice ?? 0;
  const maxPrice = state.maxPrice ?? DEFAULT_MAX_PRICE;

  // Only add price filter if it's not the full range
  if (minPrice > 0 || maxPrice < DEFAULT_MAX_PRICE) {
    filters.push({
      key: "price",
      operator: "between",
      value: { min: minPrice.toString(), max: maxPrice.toString() },
    });
  }

  // Stock filter - only products with quantity > 0
  if (state.inStockOnly) {
    filters.push({
      key: "quantity",
      operator: "greater_than",
      value: "0",
    });
  }

  // Free shipping filter - products >= Rs. 2000 qualify for free shipping
  if (state.freeShippingOnly) {
    filters.push({
      key: "price",
      operator: "greater_than_equal",
      value: FREE_SHIPPING_THRESHOLD.toString(),
    });
  }

  // Featured products filter
  if (state.isFeatured) {
    filters.push({
      key: "isFeatured",
      operator: "equals",
      value: "true",
    });
  }

  // New products filter
  if (state.isNew) {
    filters.push({
      key: "isNew",
      operator: "equals",
      value: "true",
    });
  }

  // On sale products filter
  if (state.isOnSale) {
    filters.push({
      key: "isOnSale",
      operator: "equals",
      value: "true",
    });
  }

  return filters;
}

/**
 * Serializes filter array to JSON string for API query parameter
 * @param filters - Array of filter parameters
 * @returns JSON string or undefined if no filters
 */
export function serializeFilters(filters: FilterParams[]): string | undefined {
  if (filters.length === 0) return undefined;
  return JSON.stringify(filters);
}

/**
 * Parses URL search params into ProductFilterState
 * @param searchParams - URL search params object
 * @returns ProductFilterState parsed from URL
 */
export function parseFilterStateFromUrl(
  searchParams: Record<string, string | string[] | undefined>
): ProductFilterState {
  return {
    search: (searchParams.search as string) || undefined,
    categoryId: searchParams.category
      ? parseInt(searchParams.category as string)
      : undefined,
    minPrice: searchParams.minPrice
      ? parseInt(searchParams.minPrice as string)
      : undefined,
    maxPrice: searchParams.maxPrice
      ? parseInt(searchParams.maxPrice as string)
      : undefined,
    inStockOnly: searchParams.inStock === "true",
    freeShippingOnly: searchParams.freeShipping === "true",
    isFeatured: searchParams.featured === "true",
    isNew: searchParams.new === "true",
    isOnSale: searchParams.onSale === "true",
  };
}

/**
 * Converts ProductFilterState to URL search params
 * @param state - Current filter state
 * @returns URLSearchParams object
 */
export function filterStateToUrlParams(state: ProductFilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (state.search) params.set("search", state.search);
  if (state.categoryId) params.set("category", state.categoryId.toString());
  if (state.minPrice && state.minPrice > 0)
    params.set("minPrice", state.minPrice.toString());
  if (state.maxPrice && state.maxPrice < DEFAULT_MAX_PRICE)
    params.set("maxPrice", state.maxPrice.toString());
  if (state.inStockOnly) params.set("inStock", "true");
  if (state.freeShippingOnly) params.set("freeShipping", "true");
  if (state.isFeatured) params.set("featured", "true");
  if (state.isNew) params.set("new", "true");
  if (state.isOnSale) params.set("onSale", "true");

  return params;
}

/**
 * Creates an empty/default filter state
 */
export function getDefaultFilterState(): ProductFilterState {
  return {
    search: "",
    categoryId: undefined,
    minPrice: 0,
    maxPrice: DEFAULT_MAX_PRICE,
    inStockOnly: false,
    freeShippingOnly: false,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
  };
}
