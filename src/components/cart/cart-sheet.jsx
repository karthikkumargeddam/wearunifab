"use client";

import { useCart } from "@/context/cart-context";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";

export function CartSheet() {
  const { items, totalItems, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="relative flex items-center gap-1">
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-slate-900">
              {totalItems}
            </span>
          )}
          <ShoppingCart className="h-6 w-6" />
          <span className="hidden text-xs font-semibold sm:block">Cart</span>
        </button>
      </SheetTrigger>

      <SheetContent className="flex flex-col bg-slate-950 text-slate-100">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Your Cart</span>
            <span className="text-xs text-slate-400">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </span>
          </SheetTitle>
        </SheetHeader>

        <div className="mt-4 flex-1 space-y-3 overflow-auto pr-2">
          {items.length === 0 && (
            <p className="text-sm text-slate-400">Your cart is empty.</p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 rounded-md border border-slate-800 bg-slate-900/70 p-2"
            >
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded bg-slate-800">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/product/${item.slug || item.id}`}
                    className="text-xs font-semibold hover:text-amber-300"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-amber-400">₹{item.price}</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="flex h-6 w-6 items-center justify-center rounded border border-slate-700 text-xs"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-xs">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="flex h-6 w-6 items-center justify-center rounded border border-slate-700 text-xs"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-500 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 pt-3 mt-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">Subtotal</span>
            <span className="text-base font-bold text-amber-400">
              ₹{subtotal.toFixed(2)}
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            Taxes and shipping will be calculated at checkout.
          </p>
          <div className="flex gap-2 pt-1">
            <Button
              size="sm"
              className="flex-1 bg-amber-500 text-slate-900 hover:bg-amber-400"
              disabled={items.length === 0}
            >
              Proceed to Checkout
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-slate-700 text-xs"
              disabled={items.length === 0}
              onClick={clearCart}
            >
              Clear
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
