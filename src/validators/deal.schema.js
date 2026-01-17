import { z } from "zod";

/**
 * Discovery (GET /deals)
 */
export const discoverySchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  long: z.coerce.number().min(-180).max(180),
  radius: z.coerce.number().positive().max(50),
});

/**
 * Create Deal (POST /deals) – we’ll use this later
 */
export const createDealSchema = z.object({
  merchant_id: z.string().min(1),
  title: z.string().min(1),
  total_vouchers: z.number().int().positive(),
  valid_until: z.string().datetime(),
  location: z.object({
    lat: z.number().min(-90).max(90),
    long: z.number().min(-180).max(180),
  }),
});
