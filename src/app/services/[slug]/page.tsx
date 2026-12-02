import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  SERVICES,
  getServiceBySlug,
  getSimilarServices,
} from "@/data/services";
import { PhotoGrid } from "@/components/services/PhotoGrid";
import { StickyBookingPanel } from "@/components/services/StickyBookingPanel";
import { ServiceCard } from "@/components/home/ServiceCard";
import { BUSINESS } from "@/data/business";
import {
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  FileCheck,
} from "lucide-react";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const title = `${service.title} in Kandivali East, Mumbai | Vyanktesh Construction`;
  const description = `${service.shortDescription} Starting from ₹${
    service.startingPrice ? service.startingPrice.toLocaleString("en-IN") : "Request"
  } ${service.unit}. Free site inspection in Mumbai.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: service.coverImage, alt: service.title }],
    },
  };
}

// Pre-render all 18 static service slugs
export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const similarServices = getSimilarServices(service, 3);

  // Service JSON-LD Schema
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: BUSINESS.name,
      telephone: BUSINESS.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.street,
        addressLocality: "Kandivali East",
        addressRegion: "Maharashtra",
        postalCode: "400101",
        addressCountry: "IN",
      },
    },
    areaServed: service.serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    offers: {
      "@type": "Offer",
      price: service.startingPrice || 0,
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: service.startingPrice || 0,
        priceCurrency: "INR",
        unitText: service.unit,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: service.rating.toString(),
      reviewCount: service.reviewsCount.toString(),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-brand-orange transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link
            href={`/?cat=${encodeURIComponent(service.category)}`}
            className="hover:text-brand-orange transition-colors"
          >
            {service.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-900 font-semibold truncate">{service.title}</span>
        </nav>

        {/* Title Header */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-brand-orange bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full">
              {service.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{service.rating.toFixed(2)}</span>
              <span className="text-slate-400 font-normal">({service.reviewsCount} verified reviews)</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {service.durationEstimate}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-navy-950 tracking-tight">
            {service.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-2">
            <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
            <span>Serving: {service.serviceAreas.join(" • ")}</span>
          </div>
        </div>

        {/* Photo Grid Gallery (Airbnb 5-photo mosaic) */}
        <PhotoGrid
          serviceId={service.id}
          coverImage={service.coverImage}
          title={service.title}
          galleryImages={service.galleryImages}
        />

        {/* Two-Column Layout: Left Content & Right Sticky Booking Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start pb-20">
          {/* Left Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-10">
            {/* Short Intro Callout */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80">
              <p className="text-base text-navy-950 leading-relaxed font-medium">
                {service.shortDescription}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200/60 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{BUSINESS.endorsement}</span>
                </div>
                <div className="flex items-center gap-1.5 text-navy-900">
                  <FileCheck className="w-4 h-4 text-brand-orange" />
                  <span>Written Warranty & 100% Tax Invoice</span>
                </div>
              </div>
            </div>

            {/* What's Included */}
            <div>
              <h2 className="text-xl font-black text-navy-950 mb-4 pb-2 border-b border-slate-100">
                What&apos;s Included in this Service
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.whatsIncluded.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-800 leading-snug font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Description */}
            <div>
              <h2 className="text-xl font-black text-navy-950 mb-3 pb-2 border-b border-slate-100">
                Workmanship & Technical Specifications
              </h2>
              <div className="prose text-sm text-slate-700 leading-relaxed space-y-3 max-w-none">
                <p>{service.longDescription}</p>
                <p>
                  Every project in Kandivali and Western Mumbai is closely overseen by experienced
                  civil supervisors. We adhere to Mumbai housing society guidelines regarding
                  working hours, noise isolation, dust masking, and debris evacuation via authorized
                  transport.
                </p>
              </div>
            </div>

            {/* 4-Step Execution Process */}
            <div>
              <h2 className="text-xl font-black text-navy-950 mb-4 pb-2 border-b border-slate-100">
                Our 4-Step Execution Process
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden"
                  >
                    <div className="text-xs font-black text-brand-orange uppercase mb-1">
                      Step 0{step.step}
                    </div>
                    <h3 className="font-bold text-navy-950 text-sm mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div>
              <h2 className="text-xl font-black text-navy-950 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-orange" />
                <span>Frequently Asked Questions</span>
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
                  >
                    <h4 className="text-sm font-bold text-navy-950 mb-1.5">
                      {faq.question}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-2">Tags:</span>
              {service.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column (1 Col) - Sticky Airbnb Booking Panel */}
          <div className="lg:col-span-1">
            <StickyBookingPanel service={service} />
          </div>
        </div>

        {/* Similar Services in this Category */}
        {similarServices.length > 0 && (
          <section className="pt-16 pb-12 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-navy-950">
                  Similar {service.category} Solutions
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Explore complementary contracting options for your home renovation.
                </p>
              </div>

              <Link
                href={`/?cat=${encodeURIComponent(service.category)}`}
                className="text-xs font-bold text-brand-orange hover:text-brand-orange-hover flex items-center gap-1"
              >
                <span>View all</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarServices.map((sim) => (
                <ServiceCard key={sim.id} service={sim} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
