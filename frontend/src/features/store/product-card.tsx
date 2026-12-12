"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/button";
import { useAddToCart } from "@/features/cart/use-add-to-cart";
import type { Item } from "@/features/item/schema";
import { classNames } from "@/lib/class-names";
import { formatPrice } from "@/lib/format";

const badgeClassName = "absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-medium";

export function ProductCard({ item, index }: { item: Item; index: number }) {
  const add = useAddToCart();
  const quickAdd = () =>
    add.mutate({ id: item.id, qty: 1 }, { onSettled: () => setTimeout(() => add.reset(), 1500) });
  const label = add.isPending
    ? "Adding…"
    : add.isSuccess
      ? "Added ✓"
      : add.isError
        ? add.error.message
        : "Quick add";
  return (
    <article
      className="group motion-safe:animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 transition duration-300 group-hover:shadow-lg">
        <Link
          href={`/items/${item.id}`}
          aria-label={item.name}
          className="absolute inset-0 block after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-neutral-900"
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={classNames(
              "object-cover transition duration-500 motion-safe:group-hover:scale-105",
              item.stock === 0 && "opacity-60",
            )}
          />
        </Link>
        {item.stock === 0 ? (
          <span className={classNames(badgeClassName, "bg-neutral-900 text-white")}>Sold out</span>
        ) : (
          item.stock <= 5 && (
            <span className={classNames(badgeClassName, "bg-amber-100 text-amber-900")}>
              Only {item.stock} left
            </span>
          )
        )}
        {item.stock > 0 && (
          <Button
            variant="secondary"
            size="sm"
            disabled={add.isPending}
            onClick={quickAdd}
            className="absolute inset-x-3 bottom-3 z-10 motion-safe:translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
          >
            {label}
          </Button>
        )}
      </div>
      <Link
        href={`/items/${item.id}`}
        className="mt-3 block focus-visible:outline-2 focus-visible:outline-neutral-900"
      >
        <span className="block font-medium transition-colors group-hover:text-neutral-600">
          {item.name}
        </span>
        <span className="text-neutral-500">{formatPrice(item.price)}</span>
      </Link>
    </article>
  );
}
