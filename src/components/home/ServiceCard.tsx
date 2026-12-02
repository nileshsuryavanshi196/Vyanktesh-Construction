"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShoppingBag,
  Check,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { ServiceItem } from "@/data/services";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { addItem, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  // Combine cover image and gallery images for carousel
  const images = [
    { url: service.coverImage, alt: service.title },
    ...service.galleryImages,
  ];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(service.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default quantity = 1 (or 100 sq ft for per sq ft services)
    const initialQty = service.unit === "per sq ft" ? 250 : 1;
    addItem(service, initialQty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const isFavorite = isInWishlist(service.id);
  const inCart = isInCart(service.id);

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden">
      {/* Top Image Carousel Container (Airbnb ratio) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Link href={`/services/${service.slug}`} className="block w-full h-full">
          <Image
            src={images[currentImageIndex]?.url || service.coverImage}
            alt={images[currentImageIndex]?.alt || service.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority={service.featured}
          />
        </Link>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-md text-slate-700 hover:text-rose-500 hover:bg-white transition-all shadow-sm active:scale-90"
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-700"
            }`}
          />
        </button>

        {/* Featured Tag */}
        {service.featured && (
          <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-navy-950/85 backdrop-blur-md text-amber-400 text-[10px] font-bold tracking-wider uppercase border border-navy-700">
            ★ Most Popular
          </div>
        )}

        {/* Left / Right Carousel Controls */}
        {images.length > 1 && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md flex items-center justify-center transition-transform hover:scale-110"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md flex items-center justify-center transition-transform hover:scale-110"
              aria-label="Next Image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Dots indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {images.slice(0, 5).map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? "w-3 bg-white" : "bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-brand-orange uppercase text-[11px] tracking-wide">
              {service.category}
            </span>
            <div className="flex items-center gap-1 text-slate-800 font-bold">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{service.rating.toFixed(2)}</span>
              <span className="text-slate-400 font-normal">({service.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <Link href={`/services/${service.slug}`} className="block group/title">
            <h3 className="font-bold text-navy-950 text-base leading-snug group-hover/title:text-brand-orange transition-colors line-clamp-1">
              {service.title}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {service.shortDescription}
          </p>

          {/* Duration & Location chips */}
          <div className="flex items-center gap-3 mt-3 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {service.durationEstimate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 truncate max-w-[130px]">
              <MapPin className="w-3 h-3 text-slate-400" />
              Kandivali & Suburbs
            </span>
          </div>
        </div>

        {/* Bottom Price & Action Row */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {/* Price */}
          <div className="flex flex-col">
            {service.startingPrice !== null ? (
              <>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs font-semibold text-slate-500">From</span>
                  <span className="text-lg font-black text-navy-950">
                    ₹{service.startingPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">{service.unit}</span>
              </>
            ) : (
              <span className="text-sm font-bold text-navy-900">Price on request</span>
            )}
          </div>

          {/* Quick Add to Cart / Request Quote Button */}
          {inCart && !justAdded ? (
            <Link
              href="/cart"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Send Quote</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                justAdded
                  ? "bg-emerald-600 text-white scale-95"
                  : "bg-navy-900 hover:bg-brand-orange text-white shadow-sm"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
