"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  Phone,
  MessageCircle,
  Menu,
  X,
  Search,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { SERVICE_CATEGORIES } from "@/data/services";

export function Header() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-navy-950 text-slate-300 text-xs py-2 px-4 border-b border-navy-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              {BUSINESS.endorsement}
            </span>
            <span className="hidden md:inline text-slate-400">•</span>
            <span className="hidden md:inline text-slate-300">
              Kandivali East, Mumbai • 15+ Yrs Excellence
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden lg:inline text-slate-400">
              Free Site Inspection:
            </span>
            <a
              href={`tel:${BUSINESS.contact.phone}`}
              className="text-white hover:text-brand-orange transition-colors font-semibold flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-brand-orange" />
              {BUSINESS.contact.phoneFormatted}
            </a>
            <span className="text-slate-600">/</span>
            <a
              href={`tel:${BUSINESS.contact.secondaryPhone}`}
              className="text-white hover:text-brand-orange transition-colors font-semibold"
            >
              {BUSINESS.contact.secondaryPhoneFormatted}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-navy-950 shadow-md ring-1 ring-navy-900/15 group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src={BUSINESS.logoUrl}
                  alt="Vyanktesh Construction Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base sm:text-xl tracking-tight text-navy-950 group-hover:text-navy-800 transition-colors leading-tight">
                  Vyanktesh Construction
                </span>
                <span className="text-[10px] tracking-wider uppercase font-bold text-brand-orange">
                  Civil, Interior & Fabrication
                </span>
              </div>
            </Link>

            {/* Middle Search Pill (Airbnb Style) */}
            <div className="hidden lg:flex items-center">
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="flex items-center divide-x divide-slate-200 border border-slate-300 hover:border-slate-400 rounded-full py-2.5 px-4 shadow-sm hover:shadow-md transition-all bg-white text-left"
              >
                <div className="px-3">
                  <span className="block text-xs font-bold text-navy-900">Service</span>
                  <span className="block text-xs text-slate-500 truncate max-w-[110px]">
                    {selectedCategory === "All" ? "Any Category" : selectedCategory}
                  </span>
                </div>
                <div className="px-3">
                  <span className="block text-xs font-bold text-navy-900">Location</span>
                  <span className="block text-xs text-slate-500 truncate max-w-[120px]">
                    Kandivali & Mumbai
                  </span>
                </div>
                <div className="pl-3 flex items-center gap-3">
                  <span className="text-xs text-slate-400 pr-1">Search services</span>
                  <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center">
                    <Search className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </button>
            </div>

            {/* Right Action Icons & Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* WhatsApp Fast Button */}
              <a
                href={`https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Vyanktesh Construction, I would like to inquire about your civil, interior & fabrication services in Mumbai."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
                <span>WhatsApp</span>
              </a>

              {/* Wishlist Link */}
              <Link
                href="/wishlist"
                className="relative p-2.5 rounded-full text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-in zoom-in">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Quote Cart Button */}
              <Link
                href="/cart"
                className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white transition-all shadow-sm group"
                title="View Quote Cart"
              >
                <ShoppingBag className="w-5 h-5 text-brand-orange group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold hidden sm:inline">Quote Cart</span>
                <span className="w-5 h-5 rounded-full bg-brand-orange text-white text-xs font-black flex items-center justify-center">
                  {totalCount}
                </span>
              </Link>

              {/* Mobile menu trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 hover:text-navy-900 hover:bg-slate-100 lg:hidden"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Quick Search Bar under header */}
        <div className="lg:hidden px-4 pb-3 pt-1">
          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="w-full flex items-center justify-between border border-slate-300 rounded-full py-2.5 px-4 bg-slate-50 text-slate-600 shadow-sm text-sm"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-brand-orange" />
              <span className="text-xs font-medium text-slate-700">
                Search interior, modular kitchen, grills...
              </span>
            </div>
            <span className="text-[11px] font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded-full text-navy-900">
              Kandivali
            </span>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-6 space-y-4 shadow-xl">
            <nav className="space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  pathname === "/" ? "bg-slate-100 text-brand-orange" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                All Services
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                About Us & Experience
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Contact & Office Map
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <span>Saved Wishlist</span>
                <span className="text-xs font-bold text-slate-500">{wishlistCount} items</span>
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50"
              >
                Admin Portal
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <a
                href={`tel:${BUSINESS.contact.phone}`}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy-900 text-white font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                Call {BUSINESS.contact.phoneFormatted}
              </a>
              <a
                href={`tel:${BUSINESS.contact.secondaryPhone}`}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy-800 text-white font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                Call {BUSINESS.contact.secondaryPhoneFormatted}
              </a>
              <a
                href={`https://wa.me/${BUSINESS.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us Directly
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal Overlay */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              onClick={() => setSearchModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-navy-950 mb-1">Search Home Services</h3>
            <p className="text-xs text-slate-500 mb-4">
              Explore civil, modular kitchen, fabrication, tile & interior works in Mumbai.
            </p>

            <div className="relative mb-4">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. Turnkey interior, safety grill, modular kitchen..."
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"
                autoFocus
              />
            </div>

            <div className="mb-4">
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                Filter by Category:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selectedCategory === "All"
                      ? "bg-navy-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  All Categories
                </button>
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === cat.name
                        ? "bg-brand-orange text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-400">Serving Kandivali & Greater Mumbai</span>
              <Link
                href={`/?q=${encodeURIComponent(searchQuery)}&cat=${encodeURIComponent(
                  selectedCategory
                )}`}
                onClick={() => setSearchModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold transition-colors shadow-md"
              >
                <span>Find Services</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
