"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Phone,
  Mail,
  User,
  MapPin,
  Calendar,
  Clock,
  MessageSquare,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";
import { BUSINESS } from "@/data/business";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalCount, estimatedTotal, clearCart, isLoaded } = useCart();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    preferred_date: "",
    time_slot: "Morning (9:00 AM - 12:00 PM)",
    notes: "",
    website: "", // Honeypot field
  });

  const [turnstileToken, setTurnstileToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Client-side quick checks
    if (!formData.name.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    const cleanPhone = formData.phone.trim().replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMessage(
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9 (e.g. 9004480339)."
      );
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address so we can send your confirmation.");
      return;
    }

    if (items.length === 0) {
      setErrorMessage("Your quote cart is empty. Please select at least one service.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        phone: cleanPhone,
        email: formData.email.trim().toLowerCase(),
        address: formData.address.trim(),
        preferred_date: formData.preferred_date,
        time_slot: formData.time_slot,
        notes: formData.notes.trim(),
        website: formData.website, // honeypot
        turnstile_token: turnstileToken,
        items: items.map((i) => ({
          service_id: i.id,
          title: i.title,
          quantity: i.quantity,
          unit: i.unit,
          price: i.price,
          notes: i.notes || "",
        })),
      };

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to submit enquiry. Please try again.");
      }

      // Clear the local quote cart
      clearCart();

      // Redirect to thank you page
      router.push(
        `/thank-you?id=${encodeURIComponent(data.enquiryId)}&name=${encodeURIComponent(
          formData.name
        )}&phone=${encodeURIComponent(cleanPhone)}`
      );
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <Loader2 className="w-10 h-10 animate-spin text-brand-orange mx-auto mb-4" />
        <p className="text-sm text-slate-500">Preparing checkout...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-black text-navy-950 mb-3">No Services Selected</h1>
        <p className="text-sm text-slate-500 mb-6">
          Please add services to your Quote Cart before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-brand-orange text-white font-bold text-xs"
        >
          Browse All Services
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight">
          Submit Quote Enquiry
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Zero advance payment. Our senior site engineer will contact you to schedule a free site
          inspection in Kandivali East or Greater Mumbai.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: The Form (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Honeypot field (hidden from real users) */}
            <div
              style={{
                opacity: 0,
                position: "absolute",
                top: 0,
                left: 0,
                height: 0,
                width: 0,
                zIndex: -1,
              }}
              aria-hidden="true"
            >
              <label htmlFor="website">Website / Bot Trap</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-brand-orange" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rajesh Sharma"
                className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-navy-950"
              />
            </div>

            {/* Mobile & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-orange" />
                  <span>10-Digit Mobile Number *</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-xs font-bold text-slate-500">
                    +91
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9004480339"
                    className="w-full pl-12 pr-4 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-navy-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rajesh@example.com"
                  className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-navy-950"
                />
              </div>
            </div>

            {/* Site Address / Locality */}
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                <span>Property Address / Locality in Mumbai *</span>
              </label>
              <textarea
                name="address"
                rows={2}
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. Flat 602, Evershine Millennium, Thakur Village, Kandivali East"
                className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-navy-950 resize-none"
              />
            </div>

            {/* Preferred Inspection Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Preferred Visit Date</span>
                </label>
                <input
                  type="date"
                  name="preferred_date"
                  value={formData.preferred_date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Preferred Time Slot</span>
                </label>
                <select
                  name="time_slot"
                  value={formData.time_slot}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-slate-800 bg-white"
                >
                  <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
                  <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                  <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
                </select>
              </div>
            </div>

            {/* Special Instructions / Notes */}
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-brand-orange" />
                <span>Special Instructions or Flat Requirements (Optional)</span>
              </label>
              <textarea
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Mention specific design ideas, building society timings, or urgency..."
                className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-navy-950 resize-none"
              />
            </div>

            {/* Cloudflare Turnstile Verification */}
            <div className="pt-2">
              <TurnstileWidget onVerify={(token) => setTurnstileToken(token)} />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl font-black text-sm bg-brand-orange hover:bg-brand-orange-hover text-white flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-98 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting Your Enquiry...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Submit Free Quote Request</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-400 text-center">
              By submitting, you agree to receive a follow-up phone call or WhatsApp message regarding
              your construction/interior enquiry. Zero spam guaranteed.
            </p>
          </form>
        </div>

        {/* Right Column: Cart Overview & Guarantees (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
            <h3 className="text-base font-black text-navy-950 pb-3 border-b border-slate-200">
              Services in this Enquiry ({totalCount})
            </h3>

            <div className="divide-y divide-slate-200 max-h-[380px] overflow-y-auto pr-1 my-2">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-white border border-slate-200">
                      <Image src={item.coverImage} alt={item.title} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy-950 line-clamp-1">{item.title}</h4>
                      <p className="text-slate-500 text-[11px]">
                        {item.quantity} {item.unit}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-bold text-navy-900">
                      {item.price ? `₹${(item.price * item.quantity).toLocaleString("en-IN")}` : "On Request"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-baseline justify-between">
              <span className="text-xs font-bold text-slate-600">Total Estimate:</span>
              <span className="text-xl font-black text-brand-orange">
                {estimatedTotal > 0 ? `₹${estimatedTotal.toLocaleString("en-IN")}` : "Custom Quote"}
              </span>
            </div>
          </div>

          {/* Trust Guarantees Block */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-navy-950">
              Why Homeowners Trust Vyanktesh
            </h4>

            <div className="flex items-start gap-3 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>100% Free Site Inspection:</strong> We visit your apartment, take laser
                measurements, and explain options.
              </span>
            </div>

            <div className="flex items-start gap-3 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span>
                <strong>Builder-Trusted Execution:</strong> Trusted by Samarth Erector And Developer
                &amp; K. K. Krishanan Builder for work-order civil quality.
              </span>
            </div>

            <div className="flex items-start gap-3 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>No Surprise Additions:</strong> Clear written BOQ contract before any hammer
                hits a wall.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
