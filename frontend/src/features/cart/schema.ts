import { z } from "zod";

export const cartSchema = z.strictObject({
  lines: z.array(
    z.strictObject({
      id: z.number().int(),
      name: z.string(),
      price: z.number().int().nonnegative(),
      qty: z.number().int().nonnegative(),
      image: z.string(),
    }),
  ),
  count: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
});

export const orderSchema = z.strictObject({
  orderId: z.number().int(),
  total: z.number().int(),
  status: z.literal("completed"),
});

export type Cart = z.infer<typeof cartSchema>;
export type Order = z.infer<typeof orderSchema>;
