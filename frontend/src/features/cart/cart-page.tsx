"use client";

import Image from "next/image";
import Link from "next/link";
import { Button, buttonClassName } from "@/components/button";
import { CartIcon, CheckIcon } from "@/components/icons";
import { classNames } from "@/lib/class-names";
import { formatPrice } from "@/lib/format";
import { useCart } from "./use-cart";
import { useCheckout } from "./use-checkout";
import { useRemoveFromCart } from "./use-remove-from-cart";

function ContinueShoppingLink() {
  return (
    <Link href="/" className={buttonClassName("primary")}>
      Continue shopping
    </Link>
  );
}

function CartSkeleton() {
  return (
    <div>
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="flex items-center gap-4 py-4 motion-safe:animate-pulse">
          <div className="size-20 rounded-lg bg-neutral-100" />
          <div className="flex-1">
            <div className="h-4 w-1/3 rounded bg-neutral-100" />
            <div className="mt-2 h-4 w-1/5 rounded bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CartPage() {
  const cart = useCart();
  const checkout = useCheckout();
  const remove = useRemoveFromCart();
  if (checkout.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center motion-safe:animate-fade-up">
        <div className="grid size-16 place-items-center rounded-full bg-green-100 text-green-700">
          <CheckIcon className="size-8 motion-safe:animate-pop" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Order #{checkout.data.orderId} completed
        </h1>
        <p className="text-neutral-600">
          Thanks for shopping. Total {formatPrice(checkout.data.total)}.
        </p>
        <ContinueShoppingLink />
      </div>
    );
  }
  if (cart.isPending) return <CartSkeleton />;
  if (cart.isError) return <p className="text-neutral-500">{cart.error.message}</p>;
  if (cart.data.lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-neutral-100">
          <CartIcon className="size-7 text-neutral-500" />
        </div>
        <p className="text-xl font-medium">Your cart is empty</p>
        <p className="text-neutral-500">Looks like you haven&apos;t added anything yet.</p>
        <ContinueShoppingLink />
      </div>
    );
  }
  return (
    <div className="grid gap-10 md:grid-cols-3">
      <div className="md:col-span-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Your cart
          <span className="ml-2 text-base font-normal text-neutral-500">({cart.data.count})</span>
        </h1>
        <ul>
          {cart.data.lines.map((line) => (
            <li
              key={line.id}
              className={classNames(
                "flex items-center gap-4 border-b border-neutral-200 py-5 transition-opacity motion-safe:animate-fade-up",
                remove.isPending && remove.variables === line.id && "opacity-50!",
              )}
            >
              <Link
                href={`/items/${line.id}`}
                className="focus-visible:outline-2 focus-visible:outline-neutral-900"
              >
                <Image
                  src={line.image}
                  alt={line.name}
                  width={80}
                  height={80}
                  className="size-20 rounded-lg object-cover transition motion-safe:hover:scale-105"
                />
              </Link>
              <div className="flex-1">
                <Link
                  href={`/items/${line.id}`}
                  className="font-medium hover:underline focus-visible:outline-2 focus-visible:outline-neutral-900"
                >
                  {line.name}
                </Link>
                <p className="text-sm text-neutral-500">
                  {formatPrice(line.price)} × {line.qty}
                </p>
              </div>
              <span>{formatPrice(line.price * line.qty)}</span>
              <button
                className="text-sm text-neutral-500 underline transition hover:text-red-600 focus-visible:outline-2 focus-visible:outline-neutral-900"
                onClick={() => remove.mutate(line.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
      <aside className="h-fit rounded-2xl border border-neutral-200 p-6 md:sticky md:top-24">
        <h2 className="text-lg font-medium">Order summary</h2>
        <div className="flex justify-between py-4">
          <span>Total</span>
          <span>{formatPrice(cart.data.total)}</span>
        </div>
        <Button className="w-full" disabled={checkout.isPending} onClick={() => checkout.mutate()}>
          {checkout.isPending ? "Placing order…" : "Check out"}
        </Button>
        {remove.isError && <p className="mt-4 text-sm text-red-600">{remove.error.message}</p>}
        {checkout.isError && <p className="mt-4 text-sm text-red-600">{checkout.error.message}</p>}
      </aside>
    </div>
  );
}
