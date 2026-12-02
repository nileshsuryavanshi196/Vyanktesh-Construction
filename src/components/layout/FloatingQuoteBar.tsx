"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function FloatingQuoteBar() {
  const pathname = usePathname();
  const { totalCount, estimatedTotal, isLoaded } = useCart();

  // Hide on cart, checkout, thank-you, and admin routes
  if (
    !isLoaded ||
    totalCount === 0 ||
    pathname === "/cart" ||
    pathname === "/checkout" ||
    pathname === "/thank-you" ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  const hideOnMobile = pathname.startsWith("/services/");

  return (
    <div
      className={`${
        hideOnMobile ? "hidden lg:flex" : "flex"
      } fixed bottom-4 left-4 right-4 z-40 pointer-events-none justify-center`}
    >
      <div className="pointer-events-auto max-w-2xl w-full bg-navy-950 text-white rounded-2xl px-4 py-3 shadow-float border border-navy-700 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-black truncate">
              {totalCount} {totalCount === 1 ? "Service" : "Services"} in Quote Cart
              {estimatedTotal > 0 ? ` • Est. ₹${estimatedTotal.toLocaleString("en-IN")}` : ""}
            </div>
            <div className="text-[11px] text-slate-300 truncate">
              Enter your Mobile No. &amp; Email ID to get a free quote
            </div>
          </div>
        </div>

        <Link
          href="/cart"
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-black text-xs shadow-md transition-all hover:scale-105"
        >
          <span>Request Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
