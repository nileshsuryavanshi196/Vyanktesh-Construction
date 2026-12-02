import { NextRequest, NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { updateEnquiryStatus, EnquiryStatus } from "@/lib/db";

const VALID_STATUSES: EnquiryStatus[] = ["New", "Contacted", "Quoted", "Won", "Lost"];

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuthed = await isAuthenticatedAdmin();
  if (!isAuthed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json();
    const { status, adminNotes } = body;

    if (!status || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}` },
        { status: 400 }
      );
    }

    await updateEnquiryStatus(id, status, adminNotes);

    return NextResponse.json({
      success: true,
      message: `Enquiry #${id} status updated to ${status}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update enquiry" }, { status: 500 });
  }
}
