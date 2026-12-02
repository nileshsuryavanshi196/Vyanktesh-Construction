import { redirect } from "next/navigation";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { getAllEnquiries } from "@/lib/db";
import { AdminDashboardClient } from "./AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const isAuthed = await isAuthenticatedAdmin();
  if (!isAuthed) {
    redirect("/admin/login");
  }

  const enquiries = await getAllEnquiries();

  return <AdminDashboardClient initialEnquiries={enquiries} />;
}
