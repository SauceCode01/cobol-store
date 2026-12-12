import { request } from "@/lib/http";
import { type Item, itemSchema } from "./schema";

export function fetchItem(id: number): Promise<Item> {
  return request(`/api/items/${id}`, itemSchema);
}
