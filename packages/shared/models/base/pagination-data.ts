import z from "zod";

export const PaginationData = z
    .object({ totalCount: z.number().int(), page: z.number().int(), pageSize: z.number().int() })
    .partial();