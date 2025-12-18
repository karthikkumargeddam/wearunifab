"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, MapPin, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MainNav } from "./main-nav";
import { CartSheet } from "@/components/cart/cart-sheet";

export function SiteHeader() {
  const [search, setSearch] = useState("");

  return (
    <header className="sticky top-0 z-40">
      {/* Top strip */}
      <div className="w-full bg-amber-500 text-xs text-slate-900 text-center py-1">
        FREE delivery for bulk orders – Custom workwear for your brand.
      </div>

      {/* Main Header */}
      <div className="w-full bg-slate-950 text-slate-50">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 py-2 md:gap-4 md:px-4">
          
          {/* Mobile Menu */}
          <div className="flex items-center gap-2 md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5 text-slate-200" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-slate-900 text-slate-50">
                <h2 className="mb-4 text-lg font-semibold">All Categories</h2>
                <MainNav orientation="vertical" />
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <div className="rounded bg-amber-500 px-2 py-1 text-xs font-bold uppercase text-slate-900">
              UniFab
            </div>
            <span className="hidden text-sm font-semibold sm:inline">
              CustomWear
            </span>
          </Link>

          {/* Deliver to */}
          <button className="hidden items-center gap-1 rounded px-2 py-1 text-left text-xs hover:outline hover:outline-1 hover:outline-amber-500 sm:flex">
            <MapPin className="h-4 w-4" />
            <span className="leading-tight">
              Deliver to
              <span className="block text-xs font-semibold">Your Company</span>
            </span>
          </button>

          {/* Search Bar */}
          <div className="flex flex-1 items-center">
            <div className="flex w-full items-center rounded-md bg-slate-100 px-1 py-1 text-slate-900">
              
              {/* Category dropdown example */}
              <select className="hidden h-8 rounded-sm bg-slate-200 px-2 text-xs sm:block">
                <option>All</option>
                <option>Bundles</option>
                <option>T-Shirts</option>
                <option>Hoodies</option>
                <option>Jackets</option>
              </select>

              <Input
                placeholder="Search bundles, t-shirts, uniforms..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border-0 bg-transparent text-sm focus-visible:ring-0"
              />

              <Button
                size="sm"
                className="ml-1 h-8 rounded-sm bg-amber-500 px-3 text-xs font-semibold text-slate-900 hover:bg-amber-400"
              >
                Search
              </Button>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button className="text-xs leading-tight">
              <span className="block text-[10px]">Hello, Sign in</span>
              <span className="flex items-center gap-1 text-xs font-semibold">
                Account &amp; Lists <ChevronDown className="h-3 w-3" />
              </span>
            </button>

            <button className="flex flex-col text-xs leading-tight">
              <span>Returns</span>
              <span className="font-semibold">&amp; Orders</span>
            </button>

            {/* CartSheet (Desktop) */}
            <CartSheet />
          </div>

          {/* Mobile Cart */}
          <div className="md:hidden">
            <CartSheet />
          </div>
        </div>
      </div>

      {/* Category Nav */}
      <div className="hidden w-full bg-slate-900 text-xs text-slate-100 md:block">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2">
          <MainNav orientation="horizontal" />
        </div>
      </div>
    </header>
  );
}
