"use client";

import { Button, buttonClassName } from "@/components/button";
import { classNames } from "@/lib/class-names";
import { ProductCard } from "./product-card";
import { useItems } from "./use-items";

const gridClassName = "grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4";

function Hero() {
  return (
    <section className="mb-14 rounded-2xl bg-neutral-100 px-8 py-14 text-center md:py-20">
      <p className="text-sm uppercase tracking-widest text-neutral-500">Hallownest Goods</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
        Merch from the kingdom below
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-neutral-600">
        Plush, figures, apparel and pins for every wanderer.
      </p>
      <a href="#products" className={classNames(buttonClassName("primary"), "mt-8")}>
        Shop all
      </a>
    </section>
  );
}

function ProductGridSkeleton() {
  return (
    <div className={gridClassName}>
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="motion-safe:animate-pulse">
          <div className="aspect-square rounded-xl bg-neutral-100" />
          <div className="mt-3 h-4 w-2/3 rounded bg-neutral-100" />
          <div className="mt-2 h-4 w-1/4 rounded bg-neutral-100" />
        </div>
      ))}
    </div>
  );
}

export function StorePage() {
  const items = useItems();
  if (items.isPending) {
    return (
      <>
        <Hero />
        <ProductGridSkeleton />
      </>
    );
  }
  if (items.isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-neutral-500">{items.error.message}</p>
        <Button variant="secondary" onClick={() => items.refetch()}>
          Try again
        </Button>
      </div>
    );
  }
  return (
    <>
      <Hero />
      <div id="products" className="mb-8 flex items-baseline justify-between scroll-mt-24">
        <h2 className="text-2xl font-semibold tracking-tight">All products</h2>
        <p className="text-sm text-neutral-500">{items.data.length} products</p>
      </div>
      <div className={gridClassName}>
        {items.data.map((item, index) => (
          <ProductCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </>
  );
}
