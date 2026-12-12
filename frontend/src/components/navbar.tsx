"use client";

import Link from "next/link";
import { CartIcon } from "@/components/icons";
import { useCart } from "@/features/cart/use-cart";

export function Navbar() {
  const count = useCart().data?.count ?? 0;
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-neutral-900"
        >
          Hallownest Goods
        </Link>
        <Link
          href="/cart"
          aria-label={`Cart, ${count} items`}
          className="relative rounded-full p-2 transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-900"
        >
          <CartIcon className="size-6" />
          {count > 0 && (
            <span
              key={count}
              className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-neutral-900 px-1 text-xs font-medium text-white motion-safe:animate-pop"
            >
              {count}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}
