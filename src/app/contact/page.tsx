import React from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  Building2,
  ExternalLink,
} from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact Us | Office & Site Visits in Kandivali East, Mumbai",
  description:
    "Get in touch with Vyanktesh Construction. Visit our office in Kandivali East, Mumbai or call +91 90044 80339 / +91 97023 46277 for a free site visit.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-xs font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-navy-950 mt-3 tracking-tight">
          We&apos;re Here to Help with Your Renovation
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Reach out directly to our Kandivali East office or book an on-site consultation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Information & Office Details */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-black text-navy-950 pb-3 border-b border-slate-100 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-brand-orange" />
              <span>Registered Office & Workshop</span>
            </h2>

            <div className="space-y-5 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy-950 font-bold mb-0.5">Physical Address:</strong>
                  <p className="text-slate-600 leading-relaxed">{BUSINESS.address.full}</p>
                  <p className="text-slate-400 text-xs mt-1">Landmark: {BUSINESS.address.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy-950 font-bold mb-0.5">Direct Calling Lines:</strong>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${BUSINESS.contact.phone}`}
                      className="text-brand-orange font-bold hover:underline"
                    >
                      {BUSINESS.contact.phoneFormatted}
                    </a>
                    <span className="text-slate-300">/</span>
                    <a
                      href={`tel:${BUSINESS.contact.secondaryPhone}`}
                      className="text-brand-orange font-bold hover:underline"
                    >
                      {BUSINESS.contact.secondaryPhoneFormatted}
                    </a>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">Available 9:00 AM to 8:30 PM (Mon-Sat)</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy-950 font-bold mb-0.5">WhatsApp Official Chat:</strong>
                  <a
                    href={`https://wa.me/${BUSINESS.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-bold hover:underline"
                  >
                    {BUSINESS.contact.whatsappFormatted}
                  </a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Fast response for site queries & photos</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy-950 font-bold mb-0.5">Email Inquiries:</strong>
                  <a
                    href={`mailto:${BUSINESS.contact.email}`}
                    className="text-navy-900 font-semibold hover:text-brand-orange"
                  >
                    {BUSINESS.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy-950 font-bold mb-0.5">Operating Hours:</strong>
                  <p className="text-slate-600">
                    {BUSINESS.hours.days}: {BUSINESS.hours.timings}
                  </p>
                  <p className="text-slate-500 text-xs">{BUSINESS.hours.sunday}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{BUSINESS.endorsement}</span>
              </div>

              <a
                href={BUSINESS.socialLinks.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 hover:text-brand-orange transition-colors"
              >
                <span>View Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Map Embed & Direct Visit Note */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-navy-950 pb-3 border-b border-slate-100">
            Kandivali East Location Map
          </h2>

          <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <iframe
              src="https://maps.google.com/maps?q=Vyanktesh+Construction+Kandivali+East+Mumbai+400101&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              title="Vyanktesh Construction Office Location Kandivali East Mumbai"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <p className="font-bold text-navy-950 mb-1">Visiting Our Office?</p>
            <p>
              Our office is situated in Kandivali East, Mumbai near Western Express Highway. Please call
              ahead at{" "}
              <a href={`tel:${BUSINESS.contact.phone}`} className="text-brand-orange font-bold">
                {BUSINESS.contact.phoneFormatted}
              </a>{" "}
              or{" "}
              <a href={`tel:${BUSINESS.contact.secondaryPhone}`} className="text-brand-orange font-bold">
                {BUSINESS.contact.secondaryPhoneFormatted}
              </a>{" "}
              so our senior project manager can welcome you with complete material samples and catalogues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
