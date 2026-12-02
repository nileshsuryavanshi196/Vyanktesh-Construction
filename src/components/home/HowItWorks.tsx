import React from "react";
import { CheckCircle2, ArrowRight, Layers, FileText, CalendarCheck } from "lucide-react";
import Link from "next/link";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: <Layers className="w-7 h-7 text-brand-orange" />,
      title: "Pick Services & Add to Quote Cart",
      description:
        "Browse our verified civil, modular kitchen, fabrication, tile & carpentry services. Select expected square footage or items with zero payment.",
    },
    {
      step: "02",
      icon: <FileText className="w-7 h-7 text-brand-orange" />,
      title: "Submit Your Enquiry Online",
      description:
        "Fill in your Mumbai address and preferred time slot in under 60 seconds. You receive an instant confirmation email and WhatsApp summary.",
    },
    {
      step: "03",
      icon: <CalendarCheck className="w-7 h-7 text-brand-orange" />,
      title: "Free Site Visit & Laser Measurement",
      description:
        "Our senior site engineer visits your location in Kandivali or suburbs, reviews physical layouts, and provides a transparent itemized quotation.",
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-3 tracking-tight">
            Stress-Free Contracting in 3 Simple Steps
          </h2>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            No endless sales calls, no hidden fees, and absolutely no online payments.
            Just transparent pricing and reliable Mumbai workmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 relative flex flex-col justify-between hover:shadow-card transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-slate-200">
                    {item.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-200 tracking-tighter">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-brand-orange">
                <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-600" />
                <span>Zero upfront charge</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow-md transition-all hover:scale-105"
          >
            <span>Review Quote Cart</span>
            <ArrowRight className="w-4 h-4 text-brand-orange" />
          </Link>
        </div>
      </div>
    </section>
  );
}
