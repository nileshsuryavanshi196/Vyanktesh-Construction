"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  MessageCircle,
  Plus,
  Minus,
  Check,
  Calendar,
  ShieldCheck,
  Info,
  ArrowRight,
} from "lucide-react";
import { ServiceItem } from "@/data/services";
import { useCart } from "@/context/CartContext";
import { BUSINESS } from "@/data/business";
import Link from "next/link";

interface StickyBookingPanelProps {
  service: ServiceItem;
}

export function StickyBookingPanel({ service }: StickyBookingPanelProps) {
  const { addItem, isInCart } = useCart();

  const isSqFt = service.unit === "per sq ft";
  const defaultQty = isSqFt ? 500 : 1;
  const step = isSqFt ? 100 : 1;

  const [quantity, setQuantity] = useState(defaultQty);
  const [preferredDate, setPreferredDate] = useState("");
  const [itemNotes, setItemNotes] = useState("");
  const [added, setAdded] = useState(false);

  const subtotal = service.startingPrice !== null ? service.startingPrice * quantity : null;

  const handleAddToCart = () => {
    let combinedNotes = itemNotes.trim();
    if (preferredDate) {
      combinedNotes = `Preferred Date: ${preferredDate}${combinedNotes ? ` | Note: ${combinedNotes}` : ""}`;
    }
    addItem(service, quantity, combinedNotes);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const inCart = isInCart(service.id);

  const whatsappMessage = encodeURIComponent(
    `Hello Vyanktesh Construction, I am interested in "${service.title}" (${quantity} ${service.unit}) for my property in Mumbai. Could we discuss estimated pricing and a free site visit?`
  );

  return (
    <>
      {/* Desktop Sticky Panel */}
      <div className="hidden lg:block sticky top-28 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card">
        {/* Price Header */}
        <div className="flex items-baseline justify-between pb-5 border-b border-slate-100">
          <div>
            {service.startingPrice !== null ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-semibold text-slate-500">From</span>
                <span className="text-3xl font-black text-navy-950">
                  ₹{service.startingPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-xs font-semibold text-slate-500">/{service.unit}</span>
              </div>
            ) : (
              <div className="text-2xl font-black text-navy-950">Price on request</div>
            )}
            <p className="text-[11px] text-slate-400 mt-0.5">
              Zero advance payment • Free laser measurement
            </p>
          </div>
        </div>

        {/* Quantity / Scope Selector */}
        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5">
              Estimated Scope / Quantity:
            </label>
            <div className="flex items-center border border-slate-300 rounded-2xl p-1.5 bg-slate-50">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(step, q - step))}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="flex-1 text-center font-black text-navy-950 text-base">
                {quantity} <span className="text-xs font-semibold text-slate-500">{service.unit}</span>
              </div>

              <button
                type="button"
                onClick={() => setQuantity((q) => q + step)}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Sq Ft Preset Buttons */}
            {isSqFt && (
              <div className="flex items-center gap-1.5 mt-2">
                {[350, 650, 1000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuantity(preset)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                      quantity === preset
                        ? "bg-navy-900 text-white border-navy-900"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {preset} sq ft
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Preferred Date */}
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-brand-orange" />
              <span>Preferred Site Inspection Date (Optional):</span>
            </label>
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-slate-700"
            />
          </div>

          {/* Custom Notes */}
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5">
              Specific Requirements or Flat Layout (Optional):
            </label>
            <textarea
              rows={2}
              value={itemNotes}
              onChange={(e) => setItemNotes(e.target.value)}
              placeholder="e.g. 2BHK living room ceiling, need high gloss acrylic finish..."
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-slate-700 resize-none"
            />
          </div>

          {/* Estimated Subtotal Calculation */}
          {subtotal !== null && (
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Initial Estimated Base:</span>
              <span className="text-lg font-black text-brand-orange">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
          )}

          {/* Primary Action: Add to Quote Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
              added
                ? "bg-emerald-600 text-white"
                : inCart
                ? "bg-navy-800 text-white hover:bg-navy-700"
                : "bg-brand-orange hover:bg-brand-orange-hover text-white active:scale-98"
            }`}
          >
            {added ? (
              <>
                <Check className="w-5 h-5" />
                <span>Added to Quote Cart!</span>
              </>
            ) : inCart ? (
              <>
                <Check className="w-5 h-5 text-emerald-400" />
                <span>Update Quote Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Quote Cart</span>
              </>
            )}
          </button>

          {/* WhatsApp Secondary Button */}
          <a
            href={`https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl font-bold text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
            <span>Direct WhatsApp Inquiry</span>
          </a>

          {/* Guarantee Badges */}
          <div className="pt-3 border-t border-slate-100 space-y-2 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>No online charges. Pay only after final site agreement.</span>
            </div>
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-brand-orange shrink-0" />
              <span>Free laser measurements across Kandivali & Suburbs.</span>
            </div>
          </div>

          {/* Direct Cart Link if items exist */}
          {inCart && (
            <div className="text-center pt-2">
              <Link
                href="/cart"
                className="text-xs font-bold text-navy-900 hover:text-brand-orange inline-flex items-center gap-1 underline underline-offset-4"
              >
                <span>Go to Quote Cart & Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Floating Bottom Bar / Sticky Booking */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 shadow-float">
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <div>
            {service.startingPrice !== null ? (
              <div>
                <span className="text-xs text-slate-500">From </span>
                <span className="text-lg font-black text-navy-950">
                  ₹{service.startingPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-slate-500">/{service.unit}</span>
              </div>
            ) : (
              <div className="text-sm font-bold text-navy-950">Price on request</div>
            )}
            <span className="text-[10px] text-emerald-600 font-semibold">Free Site Inspection</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center"
              aria-label="WhatsApp enquiry"
            >
              <MessageCircle className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={handleAddToCart}
              className={`px-5 py-3 rounded-2xl font-black text-xs flex items-center gap-1.5 transition-all shadow-md ${
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-brand-orange text-white active:scale-95"
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Quote</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
