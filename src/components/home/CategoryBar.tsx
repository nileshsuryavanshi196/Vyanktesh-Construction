"use client";

import React, { useRef } from "react";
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
import { SERVICE_CATEGORIES, ServiceCategory } from "@/data/services";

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
    <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center relative group">
        {/* Left Scroll Arrow */}
        <button
          type="button"
          onClick={() => scroll("left")}
          className="hidden md:flex absolute -left-3 z-10 w-8 h-8 rounded-full bg-white border border-slate-300 shadow-md items-center justify-center text-slate-700 hover:scale-105 transition-transform"
          aria-label="Scroll Categories Left"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none py-1 px-1 scroll-smooth w-full"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex flex-col items-center gap-2 pb-2 shrink-0 border-b-2 transition-all relative ${
                  isSelected
                    ? "border-navy-950 text-navy-950 font-bold"
                    : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300 font-medium"
                }`}
              >
                <div
                  className={`p-2 rounded-xl transition-colors ${
                    isSelected ? "bg-navy-50 text-brand-orange" : "text-slate-500 group-hover:text-slate-800"
                  }`}
                >
                  {CATEGORY_ICONS[cat.id] || <LayoutGrid className="w-5 h-5" />}
                </div>
                <span className="text-xs whitespace-nowrap">{cat.name}</span>
                {isSelected && (
                  <span className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-brand-orange rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Scroll Arrow */}
        <button
          type="button"
          onClick={() => scroll("right")}
          className="hidden md:flex absolute -right-3 z-10 w-8 h-8 rounded-full bg-white border border-slate-300 shadow-md items-center justify-center text-slate-700 hover:scale-105 transition-transform"
          aria-label="Scroll Categories Right"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
