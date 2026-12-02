import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Vyanktesh Construction",
  description: "Terms and conditions for services and quotation enquiries with Vyanktesh Construction.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-3xl font-black text-navy-950 mb-2">Terms and Conditions</h1>
      <p className="text-xs text-slate-400 mb-8">Last Updated: November 2026</p>

      <div className="prose text-xs sm:text-sm text-slate-700 leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">1. Nature of the Online Service</h2>
          <p>
            Vyanktesh Construction provides a quotation request platform. Adding services to the &quot;Quote
            Cart&quot; and submitting an enquiry does NOT constitute a binding civil contracting agreement
            or a financial transaction. There are <strong>no online payments</strong> processed on this
            website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">2. Free Site Inspection & Measurement</h2>
          <p>
            Initial site inspections and laser measurements in Kandivali East and surrounding Mumbai
            suburbs are conducted free of charge. The estimates displayed on the website are baseline starting
            figures. Final binding quotations are issued in writing after physical site assessment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">3. Contracting Agreements</h2>
          <p>
            All formal civil, interior, and fabrication projects commence only after both parties sign a
            detailed Bill of Quantities (BOQ) outlining scope, material specifications, payment milestones,
            and completion schedules.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-950 mb-2">4. Builder Work-Order Credentials</h2>
          <p>
            Vyanktesh Construction executes civil and finishing contracts awarded via work orders by
            reputed builders including <strong>Samarth Erector And Developer</strong>,{" "}
            <strong>K. K. Krishanan Builder</strong>, and{" "}
            <strong>Ashwini Infrastructure Pvt. Ltd.</strong>, adhering strictly to construction
            quality, worker safety, and structural integrity norms.
          </p>
        </section>
      </div>
    </div>
  );
}
