import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  Users,
  HardHat,
  CheckCircle2,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ProjectsPortfolio } from "@/components/home/ProjectsPortfolio";

export const metadata: Metadata = {
  title: "About Us | Vyanktesh Construction Kandivali East Mumbai",
  description:
    "Learn about Vyanktesh Construction, trusted civil, interior & fabrication contractors in Mumbai with 15+ years of experience. Trusted by Samarth Erector And Developer & K. K. Krishanan Builder.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
          Our Story & Craftsmanship
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-navy-950 mt-4 tracking-tight">
          Building Homes with Integrity in Kandivali & Greater Mumbai
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
          For over 15 years, Vyanktesh Construction has been a trusted civil, building repair,
          interior, and fabrication contractor for Mumbai homeowners, housing societies, and builders.
        </p>
      </div>

      {/* Main Story & Builder Credentials Block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-card border border-slate-200">
          <Image
            src="/images/services/seepage-drainage-repair.jpg"
            alt="Vyanktesh Construction Site Supervision Mumbai"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex items-end p-8">
            <div className="text-white">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block">
                Builder Work-Order Track Record
              </span>
              <p className="text-lg font-black">{BUSINESS.endorsement}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-black text-navy-950">
            Precision Civil &amp; Interior Engineering
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Vyanktesh Construction works directly on formal work orders awarded by reputed Mumbai
            builders and developers including <strong>Samarth Erector And Developer</strong>,{" "}
            <strong>K. K. Krishanan Builder</strong>, and{" "}
            <strong>Ashwini Infrastructure Pvt. Ltd.</strong> — executing civil, structural,
            waterproofing, and finishing works strictly per their building plans and BOQ standards.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Alongside builder contracts, our society rehabilitation team has successfully delivered
            building repair and restoration works at <strong>Gold Coin Society</strong> (Thakur
            Complex, Kandivali East), <strong>Adarsh Building</strong> (Vile Parle), and{" "}
            <strong>Windflower &amp; Sunflower</strong> (Twin Residential Towers, Opposite IT Park, Goregaon East).
          </p>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">
                Trusted by Leading Builders: Samarth Erector And Developer • K. K. Krishanan Builder • Ashwini Infrastructure Pvt. Ltd.
              </strong>
              <span>
                Contracted by builders for on-site civil &amp; finishing execution across Kandivali East,
                Goregaon East, Vile Parle, and Greater Mumbai.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars of Excellence */}
      <div className="mb-20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h3 className="text-xl sm:text-2xl font-black text-navy-950">Why Choose Vyanktesh?</h3>
          <p className="text-xs text-slate-500 mt-1">Our commitments to every Mumbai homeowner</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-white text-brand-orange flex items-center justify-center shadow-sm mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-navy-950 text-base mb-1">Authentic Materials</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We exclusively utilize genuine IS-marked brands: Greenply, CenturyPly, Saint-Gobain Gyproc,
              Jindal Steel, Astral Pipes, and Asian Paints Royale.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-white text-brand-orange flex items-center justify-center shadow-sm mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-navy-950 text-base mb-1">Society Compliance</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strict compliance with Mumbai cooperative housing society guidelines regarding working
              hours (10 AM to 6 PM), Sunday rest, and clean elevator usage.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-white text-brand-orange flex items-center justify-center shadow-sm mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-navy-950 text-base mb-1">Transparent Pricing</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Zero surprise billing. Every item, unit rate, square footage, and hardware specification
              is documented in writing prior to commencing work.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-white text-brand-orange flex items-center justify-center shadow-sm mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-navy-950 text-base mb-1">Workmanship Warranty</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We provide written 1-year workmanship warranties on all carpentry, tile laying, and
              fabrication, backed by prompt service support.
            </p>
          </div>
        </div>
      </div>

      {/* Empanelled Builders & Completed Society Projects */}
      <div className="mb-20 -mx-4 sm:-mx-6 lg:-mx-8">
        <ProjectsPortfolio />
      </div>

      {/* Complete 25 Services Directory */}
      <div className="mb-20 bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Our Complete Scope
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-navy-950 mt-3">
            25+ Building Repair, Society Maintenance & Civil Services
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BUSINESS.ourServices.map((srv, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-navy-950 shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
              <span>
                {idx + 1}. {srv}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl">
        <h3 className="text-2xl sm:text-3xl font-black mb-3">Schedule Your Free Site Inspection</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mb-8 leading-relaxed">
          Have an upcoming renovation in Kandivali, Borivali, or Malad? Invite our senior site engineer
          for an on-site consultation and laser survey at zero cost.
        </p>
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-black text-sm shadow-md transition-all hover:scale-105"
        >
          <span>Build Your Quote Cart</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
