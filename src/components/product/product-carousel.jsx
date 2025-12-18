"use client";

import { ProductCard } from "./product-card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export function ProductCarousel({ title, products = [] }) {
  return (
    <section className="mx-auto mb-6 max-w-6xl px-3 md:px-4">
      <h2 className="mb-3 text-lg font-semibold text-slate-50">{title}</h2>
      <div className="rounded-lg bg-slate-900/70 p-3 border border-slate-800">
        <ScrollArea className="w-full">
          <div className="flex gap-3">
            {products.map((p) => (
              <div key={p.id} className="w-[160px] sm:w-[190px] md:w-[210px]">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </section>
  );
}
