import { z } from "zod";

export const itemSchema = z.strictObject({
  id: z.number().int(),
  name: z.string(),
  description: z.string(),
  price: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
  image: z.string(),
});

export type Item = z.infer<typeof itemSchema>;
