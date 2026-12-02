import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Home } from "lucide-react";
import { BUSINESS } from "@/data/business";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-card">
        <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-navy-950 mx-auto mb-6 shadow-md">
          <Image
            src={BUSINESS.logoUrl}
            alt="Vyanktesh Construction Logo"
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>

        <span className="text-4xl font-black text-navy-950 font-mono">404</span>
        <h1 className="text-xl font-black text-navy-950 mt-1 mb-2">Page Under Construction</h1>
        <p className="text-xs text-slate-500 mb-8 leading-relaxed">
          The page or service you are looking for does not exist or has been relocated.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
