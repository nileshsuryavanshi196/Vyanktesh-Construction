import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { getAllEnquiries } from "@/lib/db";

export async function GET() {
  const isAuthed = await isAuthenticatedAdmin();
  if (!isAuthed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const enquiries = await getAllEnquiries();

    // Generate CSV Header
    const headers = [
      "Enquiry ID",
      "Date",
      "Customer Name",
      "Phone",
      "Email",
      "Location / Address",
      "Preferred Date",
      "Time Slot",
      "Status",
      "Total Estimate (INR)",
      "Selected Services",
      "Customer Notes",
      "Admin Notes",
    ];

    const rows = enquiries.map((enq) => {
      const servicesSummary = (enq.items || [])
        .map((i) => `${i.title} (${i.quantity} ${i.unit})`)
        .join("; ");

      return [
        enq.id,
        enq.created_at,
        enq.name,
        `+91${enq.phone}`,
        enq.email,
        enq.address || "",
        enq.preferred_date || "",
        enq.time_slot || "",
        enq.status,
        enq.total_estimate,
        servicesSummary,
        enq.notes || "",
        enq.admin_notes || "",
      ].map((field) => `"${String(field).replace(/"/g, '""')}"`);
    });

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");

    const dateStr = new Date().toISOString().slice(0, 10);
    const filename = `vyanktesh_enquiries_${dateStr}.csv`;

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to export CSV" }, { status: 500 });
  }
}
