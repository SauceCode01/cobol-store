import { request } from "@/lib/http";
import { type Cart, cartSchema, type Order, orderSchema } from "./schema";

export function fetchCart(): Promise<Cart> {
  return request("/api/cart", cartSchema);
}

export function addToCart(input: { id: number; qty: number }): Promise<Cart> {
  return request("/api/cart", cartSchema, { method: "POST", body: JSON.stringify(input) });
}

export function removeFromCart(id: number): Promise<Cart> {
  return request(`/api/cart/${id}`, cartSchema, { method: "DELETE" });
}

export function checkout(): Promise<Order> {
  return request("/api/checkout", orderSchema, { method: "POST" });
}
