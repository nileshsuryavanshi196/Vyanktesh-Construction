"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Calendar,
  AlertCircle,
  HardHat,
  MessageSquare,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BUSINESS } from "@/data/business";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    updateNotes,
    clearCart,
    totalCount,
    estimatedTotal,
    hasPriceOnRequest,
    isLoaded,
  } = useCart();

  if (!isLoaded) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500">Loading your Quote Cart...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center mx-auto mb-6 text-slate-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-navy-950 mb-2">Your Quote Cart is Empty</h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
          You haven&apos;t added any services yet. Browse our civil, modular kitchen, fabrication, tile,
          and interior services to assemble your free quote request.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm shadow-md transition-all hover:scale-105"
        >
          <span>Explore Services</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight">
            Quote Cart ({totalCount} {totalCount === 1 ? "Service" : "Services"})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review your selected home services before submitting for a 100% free site inspection.
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 self-start sm:self-auto flex items-center gap-1.5"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear All Services</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const isSqFt = item.unit === "per sq ft";
            const step = isSqFt ? 100 : 1;
            const lineSubtotal = item.price ? item.price * item.quantity : null;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-5 relative hover:shadow-card transition-shadow"
              >
                {/* Thumbnail */}
                <div className="relative w-full sm:w-36 h-36 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 150px"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                          {item.category}
                        </span>
                        <Link href={`/services/${item.slug}`}>
                          <h3 className="font-bold text-navy-950 text-base hover:text-brand-orange transition-colors">
                            {item.title}
                          </h3>
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Unit Price */}
                    <div className="text-xs text-slate-500 mt-1">
                      {item.price ? (
                        <span>
                          Rate: <strong>₹{item.price.toLocaleString("en-IN")}</strong> / {item.unit}
                        </span>
                      ) : (
                        <span className="font-medium text-navy-900">Price on request</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Notes Bar */}
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* Stepper */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-600">Scope:</span>
                      <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, Math.max(step, item.quantity - step))}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold text-navy-950 min-w-[50px] text-center">
                          {item.quantity} {item.unit.replace("per ", "")}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + step)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Line Subtotal */}
                    <div className="text-right">
                      {lineSubtotal ? (
                        <div className="text-base font-black text-navy-950">
                          ₹{lineSubtotal.toLocaleString("en-IN")}
                        </div>
                      ) : (
                        <div className="text-xs font-bold text-slate-600">Estimate on Survey</div>
                      )}
                    </div>
                  </div>

                  {/* Item Specific Notes */}
                  <div className="mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                      <span>Item Instructions / Notes:</span>
                    </div>
                    <input
                      type="text"
                      value={item.notes || ""}
                      onChange={(e) => updateNotes(item.id, e.target.value)}
                      placeholder="e.g. Living room area, preferred color, floor number..."
                      className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-orange bg-slate-50/50"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Order Summary & Checkout Action */}
        <div className="lg:col-span-1 sticky top-28 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card">
          <h2 className="text-lg font-black text-navy-950 pb-4 border-b border-slate-100">
            Quote Cart Summary
          </h2>

          <div className="py-4 space-y-3 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Total Selected Services:</span>
              <span className="font-bold text-navy-950">{totalCount} items</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Site Inspection Fee:</span>
              <span className="font-bold text-emerald-600">FREE (₹0)</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Laser Measurement & Consultation:</span>
              <span className="font-bold text-emerald-600">FREE</span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
              <div>
                <span className="text-sm font-black text-navy-950 block">Initial Estimate:</span>
                <span className="text-[10px] text-slate-400">Subject to physical site survey</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-brand-orange">
                  {estimatedTotal > 0 ? `₹${estimatedTotal.toLocaleString("en-IN")}` : "Custom"}
                </span>
                {hasPriceOnRequest && (
                  <span className="block text-[10px] text-slate-500 font-semibold">
                    + Items on Request
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-200/80 mb-5 text-[11px] text-amber-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Zero online payments.</strong> We do not take credit cards or UPI online. A site
              engineer will call you to confirm your physical survey.
            </span>
          </div>

          <Link
            href="/checkout"
            className="w-full py-4 rounded-2xl font-black text-sm bg-brand-orange hover:bg-brand-orange-hover text-white flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
          >
            <span>Proceed to Request Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="mt-4 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-slate-500 hover:text-navy-900 transition-colors"
            >
              ← Add more services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
