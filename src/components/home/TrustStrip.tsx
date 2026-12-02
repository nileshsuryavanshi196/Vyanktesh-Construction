import React from "react";
import { ShieldCheck, Award, Users, CheckCircle, Star } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function TrustStrip() {
  return (
    <section className="bg-slate-50 border-y border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {/* Stat 1 */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="text-2xl font-black text-navy-950">{BUSINESS.stats.yearsOfExperience}</div>
              <div className="text-xs font-semibold text-slate-500">Years Experience</div>
              <div className="text-[10px] text-slate-400">In Kandivali & Mumbai</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="text-2xl font-black text-navy-950">{BUSINESS.stats.projectsCompleted}</div>
              <div className="text-xs font-semibold text-slate-500">Turnkey Projects</div>
              <div className="text-[10px] text-slate-400">Homes & Commercial</div>
            </div>
          </div>

          {/* Stat 3 - Official Endorsement */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-amber-200/80 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-12 h-12 bg-amber-100/50 rounded-bl-full pointer-events-none" />
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Trusted By Builders
              </div>
              <div className="text-xs font-black text-navy-950 leading-tight mt-0.5">
                Samarth Erector, K.K. Krishanan & Ashwini Infra
              </div>
              <div className="text-[10px] text-slate-400">Work-Order Execution Contractor</div>
            </div>
          </div>

          {/* Stat 4 - Google Reviews */}
          <a
            href={BUSINESS.socialLinks.googleBusiness}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-brand-orange transition-colors group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black text-navy-950">{BUSINESS.stats.googleRating}</span>
                <div className="flex text-amber-400 text-xs">
                  {"★".repeat(5)}
                </div>
              </div>
              <div className="text-xs font-semibold text-slate-500 group-hover:text-brand-orange transition-colors">
                {BUSINESS.stats.reviewsCount}+ Google Reviews ↗
              </div>
              <div className="text-[10px] text-emerald-600 font-semibold">100% Free Site Visits</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
