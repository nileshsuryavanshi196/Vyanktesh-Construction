import React from "react";
import { Star, Quote, MapPin, CheckCircle2 } from "lucide-react";

export function Testimonials() {
  const reviews = [
    {
      name: "Amit & Sneha Parekh",
      location: "Thakur Village, Kandivali East",
      project: "Complete 2BHK Turnkey Interior",
      rating: 5,
      date: "October 2026",
      text: "Vyanktesh Construction handled our complete apartment interior in Thakur Village. From the false ceiling lighting to the modular kitchen and custom wardrobes, the finish is impeccable. Punctual, respectful of society timings, and zero surprise extra costs.",
    },
    {
      name: "Vikas Dalvi",
      location: "Lokhandwala Township, Kandivali East",
      project: "Balcony Safety Grills & Roofing Shed",
      rating: 5,
      date: "September 2026",
      text: "Living on the 18th floor, safety for my children was top priority. Vyanktesh's team installed heavy-duty SS 304 safety box grills and a polycarbonate terrace shed before the monsoons. The anchoring and welding is rock solid. Highly recommended!",
    },
    {
      name: "Dr. Rohini Kulkarni",
      location: "Near Akurli Road, Kandivali East",
      project: "Italian Marble Flooring & Bathroom Waterproofing",
      rating: 5,
      date: "August 2026",
      text: "Our master bathroom had persistent seepage issues for 2 years. Vyanktesh's plumbers identified the concealed pipe fracture, did 2 coats of waterproofing, and laid large vitrified tiles with epoxy grout. It's been bone-dry ever since.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Verified Client Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-3 tracking-tight">
              Trusted by 650+ Homeowners in Mumbai
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Read how we deliver craftsmanship, transparency, and peace of mind across Kandivali.
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center gap-2">
            <span className="text-sm font-bold text-navy-950">4.9 out of 5</span>
            <div className="flex text-amber-400 text-sm">{"★".repeat(5)}</div>
            <span className="text-xs text-slate-400">(184+ Google Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-card transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 text-sm">
                    {"★".repeat(rev.rating)}
                  </div>
                  <Quote className="w-6 h-6 text-slate-200" />
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-navy-950">{rev.name}</h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-brand-orange" />
                      {rev.location}
                    </p>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                    {rev.project}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
