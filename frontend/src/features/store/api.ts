import { z } from "zod";
import { type Item, itemSchema } from "@/features/item/schema";
import { request } from "@/lib/http";

export function fetchItems(): Promise<Item[]> {
  return request("/api/items", z.array(itemSchema));
}
