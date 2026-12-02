import { BUSINESS } from "@/data/business";
import { EnquiryItemRecord, EnquiryRecord } from "@/lib/db";
import { getEnvVar } from "@/lib/env";

export interface SendEmailPayload {
  to: string;
  from?: string;
  subject: string;
  html: string;
  text: string;
}

export interface SendEmailResult {
  success: boolean;
  id?: string;
  error?: string;
}

export interface EmailProvider {
  name: string;
  sendEmail(payload: SendEmailPayload): Promise<SendEmailResult>;
}

/**
 * Resend Email Provider Implementation
 * Free tier: 100 emails/day, 3,000/month.
 */
export class ResendEmailProvider implements EmailProvider {
  name = "Resend";
  private apiKey: string;
  private defaultFrom: string;

  constructor(apiKey: string, defaultFrom?: string) {
    this.apiKey = apiKey;
    this.defaultFrom = defaultFrom || "Vyanktesh Construction <onboarding@resend.dev>";
  }

  async sendEmail(payload: SendEmailPayload): Promise<SendEmailResult> {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: payload.from || this.defaultFrom,
          to: payload.to,
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
        }),
      });

      const data = (await response.json()) as any;

      if (!response.ok) {
        console.error("[Email Error] Resend API responded with error:", data);
        return {
          success: false,
          error: data.message || `Resend HTTP error ${response.status}`,
        };
      }

      return {
        success: true,
        id: data.id,
      };
    } catch (err: any) {
      console.error("[Email Error] Exception while sending email via Resend:", err);
      return {
        success: false,
        error: err.message || "Network exception during email dispatch",
      };
    }
  }
}

/**
 * Console/Dev Email Provider
 * Logs emails to terminal when no API key is provided, ensuring zero blocking during development.
 */
export class ConsoleEmailProvider implements EmailProvider {
  name = "Console (Dev Fallback)";

  async sendEmail(payload: SendEmailPayload): Promise<SendEmailResult> {
    console.log("\n=======================================================");
    console.log(`[LOCAL DEV EMAIL DISPATCH] TO: ${payload.to}`);
    console.log(`SUBJECT: ${payload.subject}`);
    console.log("-------------------------------------------------------");
    console.log(payload.text);
    console.log("=======================================================\n");

    return {
      success: true,
      id: `mock-msg-${Date.now()}`,
    };
  }
}

/**
 * Factory to retrieve the active email provider
 */
export function getEmailProvider(): EmailProvider {
  const apiKey = getEnvVar("RESEND_API_KEY");
  const fromEmail = getEnvVar("RESEND_FROM_EMAIL");

  if (apiKey && apiKey.trim().length > 0 && !apiKey.startsWith("re_123456789")) {
    return new ResendEmailProvider(apiKey, fromEmail);
  }

  return new ConsoleEmailProvider();
}

/**
 * HTML + Plain Text Generators for Business Owner
 */
export function generateOwnerEmailContent(
  enquiry: EnquiryRecord,
  items: EnquiryItemRecord[]
): { subject: string; html: string; text: string } {
  const subject = `New Enquiry #${enquiry.id} – ${enquiry.name} (${enquiry.phone})`;

  const cleanPhone = enquiry.phone.replace(/\D/g, "");
  const formattedPhone = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(
    `Hello ${enquiry.name}, this is Vyanktesh Construction regarding your recent quote enquiry #${enquiry.id}. When is a good time for a quick call or free site visit?`
  )}`;
  const telUrl = `tel:+${formattedPhone}`;

  const itemsRows = items
    .map(
      (item, idx) => `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 8px; font-weight: 600; color: #0b192c;">${idx + 1}. ${item.title}</td>
        <td style="padding: 12px 8px; text-align: center; color: #475569;">${item.quantity} ${item.unit}</td>
        <td style="padding: 12px 8px; text-align: right; color: #0b192c; font-weight: 600;">
          ${item.price ? `₹${(item.price * item.quantity).toLocaleString("en-IN")}` : "On Request"}
        </td>
      </tr>
      ${
        item.notes
          ? `<tr><td colspan="3" style="padding: 4px 8px 12px 8px; color: #64748b; font-size: 13px; font-style: italic;">Note: ${item.notes}</td></tr>`
          : ""
      }
    `
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${subject}</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b;">
        <div style="max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
          
          <!-- Header -->
          <div style="background-color: #0b192c; padding: 24px 32px; color: #ffffff;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <h1 style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.02em; color: #ffffff;">
                Vyanktesh Construction
              </h1>
              <span style="background-color: #f97316; color: #ffffff; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 9999px;">
                NEW LEAD
              </span>
            </div>
            <p style="margin: 8px 0 0 0; color: #94a3b8; font-size: 14px;">
              Enquiry ID: <strong style="color: #ffffff;">${enquiry.id}</strong> • ${new Date(enquiry.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
            </p>
          </div>

          <!-- Quick Action Buttons -->
          <div style="background-color: #ffedd5; padding: 16px 32px; border-bottom: 1px solid #fed7aa; display: flex; gap: 12px;">
            <a href="${telUrl}" style="background-color: #0b192c; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-size: 14px; font-weight: 600; display: inline-block;">
              📞 Call ${enquiry.phone}
            </a>
            <a href="${whatsappUrl}" style="background-color: #25d366; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-size: 14px; font-weight: 600; display: inline-block; margin-left: 10px;">
              💬 WhatsApp Customer
            </a>
          </div>

          <!-- Body Content -->
          <div style="padding: 32px;">
            <h2 style="font-size: 18px; color: #0b192c; margin-top: 0; border-bottom: 2px solid #f97316; padding-bottom: 8px; display: inline-block;">
              Customer Details
            </h2>
            <table style="width: 100%; margin-bottom: 24px; font-size: 14px;">
              <tr>
                <td style="padding: 6px 0; color: #64748b; width: 140px;">Full Name:</td>
                <td style="padding: 6px 0; font-weight: 600; color: #0b192c;">${enquiry.name}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #64748b;">Phone Number:</td>
                <td style="padding: 6px 0; font-weight: 600; color: #0b192c;">
                  <a href="${telUrl}" style="color: #f97316; text-decoration: none;">+91 ${enquiry.phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #64748b;">Email Address:</td>
                <td style="padding: 6px 0; font-weight: 500; color: #0b192c;">${enquiry.email}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #64748b;">Location / Address:</td>
                <td style="padding: 6px 0; color: #0b192c;">${enquiry.address || "Kandivali East, Mumbai (Details to be confirmed over call)"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #64748b;">Preferred Visit Date:</td>
                <td style="padding: 6px 0; color: #0b192c; font-weight: 600;">
                  ${enquiry.preferred_date || "Earliest Available"} ${enquiry.time_slot ? `(${enquiry.time_slot})` : ""}
                </td>
              </tr>
            </table>

            <!-- Requested Services -->
            <h2 style="font-size: 18px; color: #0b192c; margin-top: 16px; border-bottom: 2px solid #f97316; padding-bottom: 8px; display: inline-block;">
              Selected Services in Quote Cart
            </h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 12px;">
              <thead>
                <tr style="background-color: #f1f5f9; text-align: left; color: #475569;">
                  <th style="padding: 10px 8px; border-radius: 6px 0 0 6px;">Service</th>
                  <th style="padding: 10px 8px; text-align: center;">Estimated Scope</th>
                  <th style="padding: 10px 8px; text-align: right; border-radius: 0 6px 6px 0;">Base Estimate</th>
                </tr>
              </thead>
              <tbody>
                ${itemsRows}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2" style="padding: 14px 8px; font-weight: 700; color: #0b192c; font-size: 15px;">
                    Approximate Initial Estimate:
                  </td>
                  <td style="padding: 14px 8px; text-align: right; font-weight: 800; color: #f97316; font-size: 18px;">
                    ${enquiry.total_estimate > 0 ? `₹${enquiry.total_estimate.toLocaleString("en-IN")}` : "Custom Quote"}
                  </td>
                </tr>
              </tfoot>
            </table>

            ${
              enquiry.notes
                ? `
              <div style="background-color: #f8fafc; border-left: 4px solid #f97316; padding: 14px 16px; margin-top: 24px; border-radius: 4px;">
                <p style="margin: 0 0 4px 0; font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase;">Customer Special Notes:</p>
                <p style="margin: 0; font-size: 14px; color: #0b192c;">${enquiry.notes}</p>
              </div>
            `
                : ""
            }

            <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #64748b;">
              <p style="margin: 0;">
                You can manage, update status, and review full customer records in your 
                <a href="${process.env.NEXT_PUBLIC_APP_URL || "https://vyankteshconstruction.in"}/admin" style="color: #f97316; font-weight: 600; text-decoration: none;">Admin Portal</a>.
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
NEW ENQUIRY #${enquiry.id}
Vyanktesh Construction Lead Notification
--------------------------------------------------
Customer: ${enquiry.name}
Phone: ${enquiry.phone}
Email: ${enquiry.email}
Address: ${enquiry.address || "Kandivali East, Mumbai"}
Preferred Date: ${enquiry.preferred_date || "Earliest"} (${enquiry.time_slot || "Anytime"})
Customer Notes: ${enquiry.notes || "None"}

SELECTED SERVICES:
${items.map((i, idx) => `${idx + 1}. ${i.title} - ${i.quantity} ${i.unit} (${i.price ? `₹${i.price * i.quantity}` : "On Request"})`).join("\n")}

Estimated Total: ₹${enquiry.total_estimate.toLocaleString("en-IN")}

Direct Actions:
Call Customer: +91${cleanPhone}
WhatsApp: ${whatsappUrl}
Admin Portal: ${process.env.NEXT_PUBLIC_APP_URL || "https://vyankteshconstruction.in"}/admin
  `.trim();

  return { subject, html, text };
}

/**
 * HTML + Plain Text Generators for Customer Confirmation
 */
export function generateCustomerEmailContent(
  enquiry: EnquiryRecord,
  items: EnquiryItemRecord[]
): { subject: string; html: string; text: string } {
  const subject = `Enquiry Received #${enquiry.id} – Vyanktesh Construction`;

  const itemsList = items
    .map(
      (item) => `
      <li style="padding: 8px 0; border-bottom: 1px dashed #e2e8f0; font-size: 14px;">
        <strong style="color: #0b192c;">${item.title}</strong>
        <span style="color: #64748b;">(${item.quantity} ${item.unit})</span>
      </li>
    `
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${subject}</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
          
          <div style="background-color: #0b192c; padding: 28px 32px; color: #ffffff;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff;">Vyanktesh Construction</h1>
            <p style="margin: 6px 0 0 0; color: #f97316; font-size: 14px; font-weight: 600;">
              Civil, Interior & Fabrication Specialists • Kandivali East, Mumbai
            </p>
          </div>

          <div style="padding: 32px;">
            <p style="font-size: 16px; color: #0b192c; margin-top: 0;">
              Dear <strong>${enquiry.name}</strong>,
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">
              Thank you for requesting a quotation from <strong>Vyanktesh Construction</strong>. We have successfully logged your enquiry under Reference ID <strong style="color: #f97316;">#${enquiry.id}</strong>.
            </p>

            <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 16px; margin: 20px 0;">
              <p style="margin: 0; font-size: 14px; color: #166534; font-weight: 600;">
                ✓ What Happens Next?
              </p>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #15803d; line-height: 1.5;">
                Our senior project supervisor will call you within 2 to 4 business hours to understand your layout requirements and schedule a <strong>100% free site inspection</strong> at your convenience.
              </p>
            </div>

            <h3 style="font-size: 15px; color: #0b192c; margin-bottom: 8px;">
              Summary of Selected Services:
            </h3>
            <ul style="list-style: none; padding: 0; margin: 0 0 24px 0;">
              ${itemsList}
            </ul>

            ${
              enquiry.total_estimate > 0
                ? `
              <p style="font-size: 14px; color: #475569; margin: 0 0 20px 0;">
                Estimated Starting Figure: <strong style="color: #0b192c; font-size: 16px;">₹${enquiry.total_estimate.toLocaleString("en-IN")}</strong>
                <br /><small style="color: #94a3b8;">*Final comprehensive quote will be provided after on-site laser measurements.</small>
              </p>
            `
                : ""
            }

            <div style="background-color: #f8fafc; border-radius: 10px; padding: 16px; font-size: 13px; color: #475569; margin-top: 24px;">
              <p style="margin: 0 0 6px 0; font-weight: 600; color: #0b192c;">Need urgent assistance or have questions?</p>
              <p style="margin: 0;">
                Feel free to call us at <a href="tel:${BUSINESS.contact.phone}" style="color: #f97316; font-weight: 600; text-decoration: none;">${BUSINESS.contact.phoneFormatted}</a> or ping us on 
                <a href="https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${encodeURIComponent(`Hi Vyanktesh Construction, I submitted enquiry #${enquiry.id}`)}" style="color: #25d366; font-weight: 600; text-decoration: none;">WhatsApp</a>.
              </p>
            </div>

            <p style="font-size: 12px; color: #94a3b8; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
              Vyanktesh Construction • ${BUSINESS.address.full}<br />
              Trusted by Samarth Erector And Developer • Kandivali East, Mumbai, Maharashtra 400101
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
Dear ${enquiry.name},

Thank you for choosing Vyanktesh Construction. Your quote request #${enquiry.id} has been received.

Our project supervisor will call you within 2 to 4 hours to coordinate your 100% free site inspection.

Selected Services:
${items.map((i) => `- ${i.title} (${i.quantity} ${i.unit})`).join("\n")}

Contact Us:
Phone: ${BUSINESS.contact.phoneFormatted}
WhatsApp: https://wa.me/${BUSINESS.contact.whatsappNumber}
Address: ${BUSINESS.address.full}
  `.trim();

  return { subject, html, text };
}

/**
 * Dispatch both emails with resilient failure handling
 */
export async function sendEnquiryNotifications(
  enquiry: EnquiryRecord,
  items: EnquiryItemRecord[]
): Promise<{ ownerSent: boolean; customerSent: boolean; error?: string }> {
  const provider = getEmailProvider();
  const ownerEmail = getEnvVar("OWNER_EMAIL") || "info@vyankteshconstruction.in";

  let ownerSent = false;
  let customerSent = false;
  let lastError: string | undefined;

  // 1. Send to Owner
  try {
    const ownerContent = generateOwnerEmailContent(enquiry, items);
    const ownerRes = await provider.sendEmail({
      to: ownerEmail,
      subject: ownerContent.subject,
      html: ownerContent.html,
      text: ownerContent.text,
    });
    ownerSent = ownerRes.success;
    if (!ownerRes.success) {
      lastError = ownerRes.error;
    }
  } catch (err: any) {
    lastError = err.message || "Failed to dispatch owner email";
  }

  // 2. Send to Customer
  try {
    const customerContent = generateCustomerEmailContent(enquiry, items);
    const customerRes = await provider.sendEmail({
      to: enquiry.email,
      subject: customerContent.subject,
      html: customerContent.html,
      text: customerContent.text,
    });
    customerSent = customerRes.success;
    if (!customerRes.success && !lastError) {
      lastError = customerRes.error;
    }
  } catch (err: any) {
    if (!lastError) lastError = err.message || "Failed to dispatch customer email";
  }

  return {
    ownerSent,
    customerSent,
    error: lastError,
  };
}
