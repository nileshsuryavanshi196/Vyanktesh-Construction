"use client";

import React, { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  Home,
  Clock,
  ShieldCheck,
  CalendarCheck,
  FileText,
} from "lucide-react";
import { BUSINESS } from "@/data/business";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const enquiryId = searchParams.get("id") || "ENQ-NEW";
  const customerName = searchParams.get("name") || "Valued Client";
  const customerPhone = searchParams.get("phone") || "";

  useEffect(() => {
    // Fire festive confetti on page load
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#f97316", "#0b192c", "#10b981", "#fbbf24"],
      });
    } catch {
      // Confetti fallback
    }
  }, []);

  const whatsappText = encodeURIComponent(
    `Hello Vyanktesh Construction, I just submitted enquiry #${enquiryId} on your website for my property in Mumbai. Could you please confirm receipt and let me know when we can arrange the site survey?`
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      {/* Success Badge */}
      <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-sm">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
        Enquiry Submitted Successfully
      </span>

      <h1 className="text-3xl sm:text-4xl font-black text-navy-950 mt-4 tracking-tight">
        Thank You, {customerName}!
      </h1>

      <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
        We have received your quotation request. Our senior project supervisor will call you within{" "}
        <strong>2 to 4 business hours</strong> to discuss your layout requirements and schedule a free
        on-site inspection.
      </p>

      {/* Enquiry Reference ID Card */}
      <div className="my-8 p-5 rounded-2xl bg-slate-50 border border-slate-200 inline-block max-w-md w-full">
        <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold mb-1">
          Your Official Reference ID
        </span>
        <span className="text-2xl font-black text-brand-orange tracking-wider font-mono">
          #{enquiryId}
        </span>
        <p className="text-[11px] text-slate-500 mt-2">
          A confirmation copy has been sent to your email address.
        </p>
      </div>

      {/* Next Steps Timeline */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm text-left mb-8">
        <h3 className="text-sm font-black uppercase tracking-wider text-navy-950 mb-6 text-center sm:text-left">
          What Happens Next?
        </h3>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-brand-orange flex items-center justify-center shrink-0 font-black text-sm">
              1
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950">Telephone Alignment Call</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Our site engineer will ring your mobile (+91 {customerPhone || "xxxx"}) to understand
                the flat layout, society work hours, and your preferred meeting time.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-brand-orange flex items-center justify-center shrink-0 font-black text-sm">
              2
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950">100% Free Site Laser Survey</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                We take precision laser measurements, evaluate civil modifications, wall dampness, and
                discuss material grades (BWP ply, acrylic, vitrified tiles, Jindal steel).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-brand-orange flex items-center justify-center shrink-0 font-black text-sm">
              3
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950">Transparent Itemized Quotation</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                You receive a detailed BOQ breakdown with fixed timelines, payment milestones, and zero
                surprise charges.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={`https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all hover:scale-105"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat on WhatsApp Directly</span>
        </a>

        <a
          href={`tel:${BUSINESS.contact.phone}`}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow-md transition-all hover:scale-105"
        >
          <Phone className="w-4 h-4 text-brand-orange" />
          <span>Call Us: {BUSINESS.contact.phoneFormatted}</span>
        </a>

        <Link
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ThankYouContent />
    </Suspense>
  );
}
