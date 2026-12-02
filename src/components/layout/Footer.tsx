import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-12 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-navy-900 shadow-lg ring-1 ring-white/15 shrink-0">
                <Image
                  src={BUSINESS.logoUrl}
                  alt="Vyanktesh Construction Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Vyanktesh Construction
                </span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-brand-orange">
                  Civil, Interior & Fabrication
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Premier civil and interior contracting firm based in Kandivali East, Mumbai.
              From turnkey apartments to structural MS/SS fabrication, modular kitchens, and
              waterproof tiling, we deliver precision craftsmanship on time.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-700 text-amber-400 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{BUSINESS.endorsement}</span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="text-center px-3 py-2 rounded-lg bg-navy-900 border border-navy-800">
                <div className="text-base font-extrabold text-white">15+</div>
                <div className="text-[10px] text-slate-400">Years Exp.</div>
              </div>
              <div className="text-center px-3 py-2 rounded-lg bg-navy-900 border border-navy-800">
                <div className="text-base font-extrabold text-brand-orange">650+</div>
                <div className="text-[10px] text-slate-400">Projects Done</div>
              </div>
              <a
                href={BUSINESS.socialLinks.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center px-3 py-2 rounded-lg bg-navy-900 border border-navy-800 hover:border-brand-orange transition-colors"
              >
                <div className="text-base font-extrabold text-amber-400">4.9 ★</div>
                <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <span>Google Profile</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </div>
              </a>
            </div>
          </div>

          {/* Service Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Service Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/?cat=${encodeURIComponent(cat.name)}`}
                    className="text-slate-400 hover:text-brand-orange transition-colors flex items-center gap-1.5"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Trust */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/about" className="hover:text-brand-orange transition-colors">
                  About Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-orange transition-colors">
                  Office Location & Map
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-brand-orange transition-colors">
                  Saved Services
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-orange transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-orange transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-amber-400 transition-colors">
                  Admin Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Office & Direct Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Office & Site Visits
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="leading-snug">{BUSINESS.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`tel:${BUSINESS.contact.phone}`}
                    className="hover:text-brand-orange transition-colors font-semibold"
                  >
                    {BUSINESS.contact.phoneFormatted}
                  </a>
                  <a
                    href={`tel:${BUSINESS.contact.secondaryPhone}`}
                    className="hover:text-brand-orange transition-colors font-semibold"
                  >
                    {BUSINESS.contact.secondaryPhoneFormatted}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <a
                  href={`mailto:${BUSINESS.contact.email}`}
                  className="hover:text-brand-orange transition-colors"
                >
                  {BUSINESS.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  {BUSINESS.hours.days}: {BUSINESS.hours.timings}
                  <br />
                  <span className="text-slate-400">{BUSINESS.hours.sunday}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Localities Badges */}
        <div className="py-6 border-b border-navy-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-white mr-2">Key Service Locations:</span>
            {BUSINESS.serviceAreas.map((area, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-[11px] bg-navy-900 border border-navy-800 text-slate-300 px-2.5 py-1 rounded-md"
              >
                <CheckCircle2 className="w-3 h-3 text-brand-orange" />
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            © {new Date().getFullYear()} Vyanktesh Construction. All rights reserved.
            Domain:{" "}
            <a
              href="https://vyankteshconstruction.in"
              className="text-slate-300 hover:text-white underline underline-offset-2"
            >
              vyankteshconstruction.in
            </a>
          </p>

          <p className="flex items-center gap-1 text-slate-400">
            <span>
              Trusted Contractor for Builders: Samarth Erector And Developer • K. K. Krishanan Builder • Ashwini Infrastructure Pvt. Ltd.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
