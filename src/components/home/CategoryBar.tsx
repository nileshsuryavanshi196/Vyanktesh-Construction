"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  LayoutGrid,
  Building2,
  Droplets,
  Home,
  Hammer,
  UtensilsCrossed,
  Axe,
  Grid,
  Wrench,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";

interface CategoryBarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  All: <LayoutGrid className="w-5 h-5" />,
  "Building & Society Repair": <Building2 className="w-5 h-5" />,
  "Waterproofing & Painting": <Droplets className="w-5 h-5" />,
  "Interior Work": <Home className="w-5 h-5" />,
  "Fabrication Work": <Hammer className="w-5 h-5" />,
  "Modular Kitchen": <UtensilsCrossed className="w-5 h-5" />,
  "Carpenter Work": <Axe className="w-5 h-5" />,
  "Tiles Work": <Grid className="w-5 h-5" />,
  "Plumbing Work": <Wrench className="w-5 h-5" />,
};

export function CategoryBar({ selectedCategory, onSelectCategory }: CategoryBarProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const offset = direction === "left" ? -240 : 240;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const categories = [
    { id: "All", name: "All Services" },
    ...SERVICE_CATEGORIES.map((c) => ({ id: c.name, name: c.name })),
  ];

  return (
    <div className="lg:sticky lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        {/* Left Scroll Arrow (cleanly outside scroll track, never overlaps text) */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scroll("left")}
            className="hidden md:flex shrink-0 w-8 h-8 rounded-full bg-white border border-slate-300 shadow-sm items-center justify-center text-slate-700 hover:bg-slate-50 hover:scale-105 transition-all"
            aria-label="Scroll Categories Left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          className="flex-1 flex items-center justify-between gap-5 sm:gap-6 overflow-x-auto scrollbar-none py-1 px-0 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group/cat flex flex-col items-center gap-1.5 pb-2 shrink-0 border-b-2 transition-all relative ${
                  isSelected
                    ? "border-brand-orange text-navy-950 font-bold"
                    : "border-transparent text-slate-500 hover:text-navy-900 hover:border-slate-300 font-medium"
                }`}
              >
                <div
                  className={`p-2 rounded-xl transition-colors ${
                    isSelected
                      ? "bg-orange-50 text-brand-orange"
                      : "text-slate-500 group-hover/cat:text-navy-900 group-hover/cat:bg-slate-100"
                  }`}
                >
                  {CATEGORY_ICONS[cat.id] || <LayoutGrid className="w-5 h-5" />}
                </div>
                <span className="text-xs whitespace-nowrap">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Scroll Arrow (only shown when overflow exists) */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => scroll("right")}
            className="hidden md:flex shrink-0 w-8 h-8 rounded-full bg-white border border-slate-300 shadow-sm items-center justify-center text-slate-700 hover:bg-slate-50 hover:scale-105 transition-all"
            aria-label="Scroll Categories Right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
