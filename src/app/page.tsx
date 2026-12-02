"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICES, ServiceCategory } from "@/data/services";
import { CategoryBar } from "@/components/home/CategoryBar";
import { ServiceCard } from "@/components/home/ServiceCard";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProjectsPortfolio } from "@/components/home/ProjectsPortfolio";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { BUSINESS } from "@/data/business";
import {
  PhoneCall,
  Search,
  FilterX,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

function HomeContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("cat") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  useEffect(() => {
    const urlCat = searchParams.get("cat");
    const urlQ = searchParams.get("q");
    if (urlCat !== null) setSelectedCategory(urlCat);
    if (urlQ !== null) setSearchQuery(urlQ);
  }, [searchParams]);

  // Filter services by category and search keyword
  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      // Category filter
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;

      // Keyword filter
      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.tags.some((t) => t.toLowerCase().includes(q)) ||
        service.serviceAreas.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Category Navigation Bar (Airbnb style) */}
      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Main Listing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Active Filter Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-3 border-b border-slate-100 mb-8">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-navy-950 tracking-tight flex items-center gap-2">
              <span>{selectedCategory === "All" ? "All Construction, Repair & Interior Services" : selectedCategory}</span>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {filteredServices.length} {filteredServices.length === 1 ? "Listing" : "Listings"}
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Building Repair Work, Society Repair Work, Building Painting, Waterproofing & Turnkey Interiors • Kandivali East, Mumbai
            </p>
          </div>

          {(selectedCategory !== "All" || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:text-brand-orange-hover self-start sm:self-auto"
            >
              <FilterX className="w-4 h-4" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Services Grid (Airbnb 3/4 col responsive layout) */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200 p-8 max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-navy-950 mb-1">No services found</h3>
            <p className="text-xs text-slate-500 mb-6">
              We couldn't find any services matching &quot;{searchQuery}&quot; in{" "}
              {selectedCategory}. Try resetting your search or exploring our popular categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl bg-navy-900 text-white font-bold text-xs shadow-md hover:bg-brand-orange transition-colors"
            >
              View All Services
            </button>
          </div>
        )}
      </section>

      {/* Complete 25+ Services Scope Directory (Google Business Profile Services) */}
      <section className="bg-white border-t border-slate-200 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Our Services Scope
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 mt-3 tracking-tight">
                Building Repair, Society Repair, Waterproofing & Civil Works
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Complete A-to-Z construction, structural rehabilitation, painting & home contracting services.
              </p>
            </div>
            <div className="text-xs font-bold text-navy-900">
              Call Direct: {BUSINESS.contact.phoneFormatted} / {BUSINESS.contact.secondaryPhoneFormatted}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {BUSINESS.ourServices.map((srv, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-navy-950 hover:border-brand-orange/60 hover:bg-orange-50/30 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="leading-snug">
                  {idx + 1}. {srv}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Credibility Strip */}
      <TrustStrip />

      {/* Empanelled Builders & Completed Society Projects */}
      <ProjectsPortfolio />

      {/* How It Works (3 Steps) */}
      <HowItWorks />

      {/* Customer Testimonials */}
      <Testimonials />

      {/* Direct Site Visit CTA Section */}
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900 border border-navy-700 text-amber-400 text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-brand-orange" />
            <span>Kandivali East • Free Site Inspection Within 24 Hours</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white mb-4">
            Planning a Home Renovation or Fabrication Work in Mumbai?
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Speak directly with our senior site supervisor. We conduct on-site laser measurements,
            review architectural drawings, and provide itemized transparent quotations with zero
            hidden surprises.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
            <a
              href={`tel:${BUSINESS.contact.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-black text-sm shadow-lg hover:scale-105 transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call: {BUSINESS.contact.phoneFormatted}</span>
            </a>

            <a
              href={`tel:${BUSINESS.contact.secondaryPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-navy-800 hover:bg-navy-700 text-white border border-navy-600 font-black text-sm shadow-lg hover:scale-105 transition-all"
            >
              <PhoneCall className="w-4 h-4 text-brand-orange" />
              <span>Alt: {BUSINESS.contact.secondaryPhoneFormatted}</span>
            </a>

            <a
              href={`https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${encodeURIComponent(
                "Hello Vyanktesh Construction, I would like to book a free site visit for my apartment in Mumbai."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg hover:scale-105 transition-all"
            >
              <span>Book Site Visit on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <HomeContent />
    </Suspense>
  );
}
