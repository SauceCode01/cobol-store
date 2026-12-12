"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/button";
import { ArrowLeftIcon, CheckIcon } from "@/components/icons";
import { useAddToCart } from "@/features/cart/use-add-to-cart";
import { classNames } from "@/lib/class-names";
import { formatPrice } from "@/lib/format";
import { QuantityStepper } from "./quantity-stepper";
import { useItem } from "./use-item";

function BackLink() {
  return (
    <Link
      href="/"
      className="group mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900"
    >
      <ArrowLeftIcon className="size-4 transition-transform motion-safe:group-hover:-translate-x-1" />
      All products
    </Link>
  );
}

function ItemSkeleton() {
  return (
    <div className="grid gap-12 md:grid-cols-2">
      <div className="aspect-square rounded-2xl bg-neutral-100 motion-safe:animate-pulse" />
      <div className="flex flex-col gap-5 motion-safe:animate-pulse">
        <div className="h-10 w-2/3 rounded bg-neutral-100" />
        <div className="h-8 w-1/4 rounded bg-neutral-100" />
        <div className="h-4 w-full rounded bg-neutral-100" />
      </div>
    </div>
  );
}

function stockStatus(stock: number): { dot: string; text: string } {
  if (stock === 0) return { dot: "bg-red-500", text: "Sold out" };
  if (stock <= 5) return { dot: "bg-amber-500", text: `Only ${stock} left` };
  return { dot: "bg-green-500", text: `${stock} in stock` };
}

export function ItemPage() {
  const id = Number(useParams<{ id: string }>().id);
  const item = useItem(id);
  const add = useAddToCart();
  const [requestedQuantity, setRequestedQuantity] = useState<number>(1);
  if (item.isPending) return <ItemSkeleton />;
  if (item.isError) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-neutral-500">{item.error.message}</p>
        <BackLink />
      </div>
    );
  }
  const { name, description, price, stock, image } = item.data;
  const quantity = Math.min(requestedQuantity, item.data.stock);
  const status = stockStatus(stock);
  const addButton = (
    <Button
      className={classNames(stock > 0 && "flex-1")}
      disabled={stock === 0 || add.isPending}
      onClick={() => add.mutate({ id, qty: quantity })}
    >
      {stock === 0 ? "Sold out" : add.isPending ? "Adding…" : "Add to cart"}
    </Button>
  );
  return (
    <>
      <BackLink />
      <div className="grid gap-12 md:grid-cols-2">
        <div className="group relative aspect-square overflow-hidden rounded-2xl bg-neutral-100">
          <Image
            src={image}
            alt={name}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col items-start gap-5">
          <h1 className="text-4xl font-semibold tracking-tight">{name}</h1>
          <p className="text-2xl">{formatPrice(price)}</p>
          <p className="inline-flex items-center gap-2 text-sm text-neutral-600">
            <span className={classNames("size-2 rounded-full", status.dot)} />
            {status.text}
          </p>
          <div className="w-full border-t border-neutral-200 pt-5 text-neutral-600">
            {description}
          </div>
          {stock > 0 ? (
            <div className="flex w-full items-center gap-4">
              <QuantityStepper value={quantity} max={stock} onChange={setRequestedQuantity} />
              {addButton}
            </div>
          ) : (
            addButton
          )}
          {add.isSuccess && (
            <p className="inline-flex items-center gap-2 text-sm text-green-700 motion-safe:animate-fade-in">
              <CheckIcon className="size-4" />
              Added to your cart.
              <Link href="/cart" className="underline">
                View cart
              </Link>
            </p>
          )}
          {add.isError && (
            <p className="text-sm text-red-600 motion-safe:animate-fade-in">{add.error.message}</p>
          )}
        </div>
      </div>
    </>
  );
}
