"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Grid, Heart } from "lucide-react";
import { ServiceGalleryImage } from "@/data/services";
import { ImageLightbox } from "./ImageLightbox";
import { useWishlist } from "@/context/WishlistContext";

interface PhotoGridProps {
  serviceId: string;
  coverImage: string;
  title: string;
  galleryImages: ServiceGalleryImage[];
}

export function PhotoGrid({
  serviceId,
  coverImage,
  title,
  galleryImages,
}: PhotoGridProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const allPhotos: ServiceGalleryImage[] = [
    { url: coverImage, alt: `${title} - Cover View` },
    ...galleryImages,
  ];

  const handleOpenPhoto = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const isFavorite = isInWishlist(serviceId);

  return (
    <>
      <div className="relative rounded-3xl overflow-hidden bg-slate-100 mb-8 shadow-sm">
        {/* Wishlist Button on Photo */}
        <button
          type="button"
          onClick={() => toggleWishlist(serviceId)}
          className="absolute top-4 right-4 z-20 p-3 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:text-rose-500 hover:bg-white shadow-md transition-all active:scale-95"
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-800"
            }`}
          />
        </button>

        {/* Desktop 5-Photo Grid (Airbnb Style) */}
        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2.5 h-[420px] lg:h-[480px]">
          {/* Main Large Photo (Left Half) */}
          <div
            onClick={() => handleOpenPhoto(0)}
            className="col-span-2 row-span-2 relative cursor-pointer group overflow-hidden"
          >
            <Image
              src={allPhotos[0]?.url || coverImage}
              alt={allPhotos[0]?.alt || title}
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 50vw, 40vw"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>

          {/* 4 Smaller Photos (Right Half) */}
          {allPhotos.slice(1, 5).map((photo, idx) => (
            <div
              key={idx}
              onClick={() => handleOpenPhoto(idx + 1)}
              className="relative cursor-pointer group overflow-hidden"
            >
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="25vw"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>

        {/* Mobile Single Photo Carousel View */}
        <div
          onClick={() => handleOpenPhoto(0)}
          className="md:hidden relative aspect-[4/3] w-full cursor-pointer"
        >
          <Image
            src={allPhotos[0]?.url || coverImage}
            alt={allPhotos[0]?.alt || title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* "Show all photos" Pill Button */}
        <button
          type="button"
          onClick={() => handleOpenPhoto(0)}
          className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-md text-navy-950 font-bold text-xs shadow-md border border-slate-200 hover:bg-white hover:scale-105 transition-all"
        >
          <Grid className="w-4 h-4 text-brand-orange" />
          <span>Show all {allPhotos.length} photos</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        images={allPhotos}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
