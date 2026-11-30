// // hooks/use-progressive-api.ts
// import { PUBLIC_API_URL } from '@/config';
// import { ApiService, PaginatedRequest, PaginatedResponse } from '@/lib/api/client';
// import { useInfiniteQuery, UseInfiniteQueryOptions } from '@tanstack/react-query';

// export function useProgressiveApiService(endpoint: string) {
//   const apiService = new ApiService(`${PUBLIC_API_URL}/api/v1/${endpoint}`);

//   // Infinite loading hook for progressive data tables
//   const useInfiniteList = <T>(
//     baseParams: Omit<PaginatedRequest, 'page'>,
//     options?: UseInfiniteQueryOptions<
//       PaginatedResponse<T>,
//       Error,
//       PaginatedResponse<T>[],
//       PaginatedResponse<T>,
//       (string | PaginatedRequest)[]
//     >
//   ) => {
//     return useInfiniteQuery({
//       queryKey: [endpoint, 'infinite', baseParams],
//       queryFn: async ({ pageParam = 1 }) => {
//         const params = {
//           ...baseParams,
//           page: pageParam as number,
//         };
//         return apiService.getPaginatedList<T>(params);
//       },
//       getNextPageParam: (lastPage, pages) => {
//         if (!lastPage.pagination) return undefined;

//         const { page, totalPages } = lastPage.pagination;
//         return page < totalPages ? page + 1 : undefined;
//       },
//       initialPageParam: 1,
//       staleTime: 5 * 60 * 1000, // 5 minutes
//       gcTime: 10 * 60 * 1000,   // 10 minutes
//       ...options,
//     });
//   };

//   // Standard paginated hook (fallback)
//   const usePaginatedList = <T>(
//     params?: PaginatedRequest,
//     options?: any
//   ) => {
//     return apiService.getPaginatedList<T>(params);
//   };

//   return {
//     useInfiniteList,
//     usePaginatedList,
//     apiService,
//   };
// }
