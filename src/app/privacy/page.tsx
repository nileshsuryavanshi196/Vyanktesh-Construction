import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Vyanktesh Construction",
  description: "Privacy policy for Vyanktesh Construction web application and quote enquiry service.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-3xl font-black text-navy-950 mb-2">Privacy Policy</h1>
      <p className="text-xs text-slate-400 mb-8">Last Updated: November 2026</p>

      <div className="prose text-xs sm:text-sm text-slate-700 leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">1. Overview</h2>
          <p>
            Vyanktesh Construction (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) operates the website{" "}
            <strong>vyankteshconstruction.in</strong>. We respect your personal data and are committed to
            protecting your privacy in accordance with applicable Indian laws and the Information
            Technology Act, 2000.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">2. Information We Collect</h2>
          <p>
            When you submit a Quote Cart enquiry on our web application, we collect:
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Your full name</li>
            <li>10-digit Indian mobile number</li>
            <li>Email address</li>
            <li>Property address or locality in Mumbai</li>
            <li>Selected service items, estimated scope, and notes</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">3. How We Use Your Information</h2>
          <p>
            Your information is used strictly to:
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Generate your quotation enquiry and send you an email confirmation</li>
            <li>Contact you via telephone or WhatsApp to schedule your free site inspection</li>
            <li>Coordinate site measurements and prepare your detailed Bill of Quantities (BOQ)</li>
          </ul>
          <p className="mt-2 font-bold text-navy-950">
            We NEVER sell, rent, or trade your contact information to any third-party marketing firms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">4. Spam Protection & Security</h2>
          <p>
            We use Cloudflare Turnstile to prevent automated abuse and spam bots. Turnstile processes
            standard HTTP headers and security tokens without tracking users across non-Cloudflare sites.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">5. Contact Us</h2>
          <p>
            If you have questions regarding this Privacy Policy, please contact us at{" "}
            <a href="mailto:info@vyankteshconstruction.in" className="text-brand-orange font-bold">
              info@vyankteshconstruction.in
            </a>{" "}
            or visit our office in Kandivali East, Mumbai.
          </p>
        </section>
      </div>
    </div>
  );
}
