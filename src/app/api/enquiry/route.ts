import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, enquiryFormSchema, verifyTurnstileToken } from "@/lib/security";
import { createEnquiry, updateEnquiryEmailStatus } from "@/lib/db";
import { sendEnquiryNotifications } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    // 1. IP extraction & Rate Limiting
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    const { allowed, remaining } = checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        {
          error: "Too many enquiries from this network. Please wait a few minutes or call us directly.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // 2. Honeypot check (hidden spam field)
    if (body.website && body.website.trim().length > 0) {
      console.warn(`[Spam Detected] Honeypot triggered by IP ${ip}`);
      // Return 200 to fool spam bots without saving or emailing
      return NextResponse.json({
        success: true,
        enquiryId: "ENQ-SPAM-IGNORED",
      });
    }

    // 3. Cloudflare Turnstile Verification
    const turnstilePassed = await verifyTurnstileToken(body.turnstile_token, ip);
    if (!turnstilePassed) {
      return NextResponse.json(
        {
          error: "Security challenge verification failed. Please try submitting again.",
        },
        { status: 400 }
      );
    }

    // 4. Zod Schema Validation
    const parsed = enquiryFormSchema.safeParse(body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: issue ? `${issue.message}` : "Invalid form submission",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 5. Generate human-readable Unique Enquiry ID (e.g., ENQ-2611-9482)
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const datePrefix = new Date().toISOString().slice(2, 7).replace("-", ""); // e.g. 2611
    const enquiryId = `ENQ-${datePrefix}-${randomSuffix}`;

    // 6. Compute Total Estimate
    let totalEstimate = 0;
    const dbItems = data.items.map((item) => {
      const qty = item.quantity || 1;
      const price = item.price || null;
      if (price) {
        totalEstimate += price * qty;
      }
      return {
        enquiry_id: enquiryId,
        service_id: item.service_id,
        title: item.title,
        quantity: qty,
        unit: item.unit,
        price: price,
        notes: item.notes || "",
      };
    });

    // 7. Save to Cloudflare D1 / Local DB
    await createEnquiry(
      {
        id: enquiryId,
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        preferred_date: data.preferred_date,
        time_slot: data.time_slot,
        notes: data.notes,
        total_estimate: totalEstimate,
        email_status: "pending",
      },
      dbItems
    );

    // 8. Send Dual Notification Emails (Owner + Customer)
    // Non-blocking for the customer: if email fails, enquiry is preserved
    const enquiryRecord = {
      id: enquiryId,
      created_at: new Date().toISOString(),
      name: data.name,
      phone: data.phone,
      email: data.email,
      address: data.address,
      preferred_date: data.preferred_date,
      time_slot: data.time_slot,
      notes: data.notes,
      status: "New" as const,
      total_estimate: totalEstimate,
      email_status: "pending" as const,
    };

    try {
      const emailResult = await sendEnquiryNotifications(enquiryRecord, dbItems);
      if (emailResult.ownerSent || emailResult.customerSent) {
        await updateEnquiryEmailStatus(enquiryId, "sent");
      } else {
        await updateEnquiryEmailStatus(enquiryId, "failed");
        console.error(`[Email Notice] Emails could not be dispatched: ${emailResult.error}`);
      }
    } catch (emailErr) {
      console.error("[Email Notice] Exception sending enquiry emails:", emailErr);
      await updateEnquiryEmailStatus(enquiryId, "failed");
    }

    return NextResponse.json({
      success: true,
      enquiryId: enquiryId,
      message: "Enquiry submitted successfully. We will call you within a few hours.",
    });
  } catch (error: any) {
    console.error("[API Error] Failed to process enquiry:", error);
    return NextResponse.json(
      {
        error: error.message || "An unexpected error occurred while processing your enquiry.",
      },
      { status: 500 }
    );
  }
}
