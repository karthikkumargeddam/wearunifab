"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";

export function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
  };

  const productHref = `/product/${product.slug || product.id}`; // 👈 fallback to id if slug missing

  return (
    <Card className="flex h-full flex-col border-slate-800 bg-slate-900/90 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-lg">
      <CardContent className="p-3">
        <Link href={productHref}>
          <div className="relative w-full rounded-lg border border-slate-800 bg-slate-900/70 p-2 flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-56 flex items-center justify-center">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          </div>
        </Link>

        <div className="mt-3 space-y-1 text-sm">
          <Link href={productHref}>
            <h3 className="line-clamp-2 font-semibold text-slate-100 hover:text-amber-300">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-slate-400">
            {product.badge ? product.badge : "Custom workwear bundle"}
          </p>
          <p className="text-base font-bold text-amber-400">
            ₹{product.price}
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 p-3 pt-0">
        <Button
          size="sm"
          className="flex-1 bg-amber-500 text-slate-900 hover:bg-amber-400"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>

        <Link href={productHref} className="flex-1">
          <Button
            size="sm"
            variant="outline"
            className="w-full border-slate-700 text-xs hover:border-amber-500/60"
          >
            Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
