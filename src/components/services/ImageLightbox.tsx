"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ServiceGalleryImage } from "@/data/services";

interface ImageLightboxProps {
  images: ServiceGalleryImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onNavigate(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
      }
      if (e.key === "ArrowRight") {
        onNavigate(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
      }
    },
    [isOpen, currentIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-in fade-in select-none">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between text-white z-10 max-w-6xl mx-auto w-full">
        <span className="text-sm font-semibold tracking-wider text-slate-300">
          Photo {currentIndex + 1} of {images.length}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Display Area */}
      <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => onNavigate(currentIndex === 0 ? images.length - 1 : currentIndex - 1)}
          className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-all shadow-lg active:scale-95"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* The Image */}
        <div className="relative w-full h-[65vh] sm:h-[75vh]">
          <Image
            src={currentImage.url}
            alt={currentImage.alt}
            fill
            className="object-contain"
            priority
            sizes="100vw"
          />
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => onNavigate(currentIndex === images.length - 1 ? 0 : currentIndex + 1)}
          className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-all shadow-lg active:scale-95"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Caption and Thumbnails */}
      <div className="max-w-4xl mx-auto w-full text-center z-10">
        <p className="text-xs sm:text-sm text-slate-300 mb-3 truncate">
          {currentImage.alt}
        </p>

        {/* Thumbnails row */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigate(idx)}
              className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 transition-all ${
                idx === currentIndex
                  ? "ring-2 ring-brand-orange scale-105 opacity-100"
                  : "opacity-40 hover:opacity-80"
              }`}
            >
              <Image src={img.url} alt={img.alt} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
