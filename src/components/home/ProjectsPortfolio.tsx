import React from "react";
import { Building2, FileCheck2, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function ProjectsPortfolio() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Part 1: Builders & Work-Order Execution */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Developer &amp; Builder Work Orders
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-3 tracking-tight">
              Trusted Contractor for Leading Mumbai Builders
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Leading builders and developers award us formal work orders for their building
              projects — we execute every stage strictly according to their architectural drawings,
              BOQs, and quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.builderClients.map((builder, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-navy-950 text-brand-orange flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      {builder.engagementType}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-navy-950 mb-2">
                    {builder.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {builder.scope}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Executed on Formal Builder Work Orders</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Completed Society & Building Repair Portfolio */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Proven Site Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-3 tracking-tight">
                Completed Housing Society & Building Repair Projects
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Notable society rehabilitation, structural repair & building painting works across Mumbai.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.notableProjects.map((project, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-card transition-all flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy-900 to-brand-orange" />
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold text-brand-orange uppercase tracking-wide mb-2">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="text-base font-black text-navy-950 mb-1.5">
                    {project.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                    <span>{project.location}</span>
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-navy-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Successfully Completed & Handed Over</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
