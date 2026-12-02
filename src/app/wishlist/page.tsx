"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/home/ServiceCard";

export default function WishlistPage() {
  const { wishlistIds, isLoaded } = useWishlist();

  if (!isLoaded) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500">Loading your saved services...</p>
      </div>
    );
  }

  const savedServices = SERVICES.filter((s) => wishlistIds.includes(s.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="pb-6 border-b border-slate-200 mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight flex items-center gap-2">
          <span>Saved Services</span>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
            {savedServices.length}
          </span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review services you have bookmarked for your home renovation project.
        </p>
      </div>

      {savedServices.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {savedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="max-w-md mx-auto text-center py-20 bg-slate-50 rounded-3xl border border-slate-200 p-8">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold text-navy-950 mb-1">No Saved Services Yet</h2>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Click the heart icon on any service card while browsing to save it to your wishlist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs shadow-md transition-all hover:scale-105"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
