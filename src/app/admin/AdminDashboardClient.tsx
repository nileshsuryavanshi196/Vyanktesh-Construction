"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  LogOut,
  Search,
  Phone,
  MessageCircle,
  Eye,
  X,
  Filter,
  CheckCircle,
  Clock,
  CheckCircle2,
  DollarSign,
  UserCheck,
  AlertCircle,
  Save,
} from "lucide-react";
import { EnquiryRecord, EnquiryStatus } from "@/lib/db";

interface AdminDashboardClientProps {
  initialEnquiries: EnquiryRecord[];
}

export function AdminDashboardClient({ initialEnquiries }: AdminDashboardClientProps) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [activeModalEnquiry, setActiveModalEnquiry] = useState<EnquiryRecord | null>(null);
  const [modalAdminNotes, setModalAdminNotes] = useState("");
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // Status Colors
  const STATUS_STYLES: Record<EnquiryStatus, { bg: string; text: string; border: string }> = {
    New: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    Contacted: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
    Quoted: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
    Won: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    Lost: { bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-200" },
  };

  // KPIs
  const totalCount = enquiries.length;
  const newCount = enquiries.filter((e) => e.status === "New").length;
  const contactedCount = enquiries.filter((e) => e.status === "Contacted").length;
  const quotedCount = enquiries.filter((e) => e.status === "Quoted").length;
  const wonCount = enquiries.filter((e) => e.status === "Won").length;

  // Filtered List
  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = selectedStatus === "All" || e.status === selectedStatus;
    if (!matchesStatus) return false;

    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      e.id.toLowerCase().includes(q) ||
      e.name.toLowerCase().includes(q) ||
      e.phone.includes(q) ||
      e.email.toLowerCase().includes(q) ||
      (e.address && e.address.toLowerCase().includes(q))
    );
  });

  const handleStatusChange = async (enquiryId: string, newStatus: EnquiryStatus) => {
    setIsUpdatingStatus(true);
    try {
      const res = await fetch(`/api/admin/enquiry/${enquiryId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiryId ? { ...e, status: newStatus } : e))
      );

      if (activeModalEnquiry && activeModalEnquiry.id === enquiryId) {
        setActiveModalEnquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
      }

      setStatusMessage(`Enquiry #${enquiryId} updated to ${newStatus}`);
      setTimeout(() => setStatusMessage(""), 3000);
    } catch (err: any) {
      alert(err.message || "Failed to update status");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleSaveAdminNotes = async () => {
    if (!activeModalEnquiry) return;
    setIsUpdatingStatus(true);
    try {
      const res = await fetch(`/api/admin/enquiry/${activeModalEnquiry.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: activeModalEnquiry.status,
          adminNotes: modalAdminNotes,
        }),
      });

      if (!res.ok) throw new Error("Failed to save admin notes");

      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === activeModalEnquiry.id ? { ...e, admin_notes: modalAdminNotes } : e
        )
      );

      setActiveModalEnquiry((prev) => (prev ? { ...prev, admin_notes: modalAdminNotes } : null));
      setStatusMessage("Admin notes saved successfully.");
      setTimeout(() => setStatusMessage(""), 3000);
    } catch (err: any) {
      alert(err.message || "Error saving notes");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const openDetailsModal = (enq: EnquiryRecord) => {
    setActiveModalEnquiry(enq);
    setModalAdminNotes(enq.admin_notes || "");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-black text-navy-950 tracking-tight">
            Enquiry Management Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time pipeline of quotes for Vyanktesh Construction (Kandivali East, Mumbai).
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* CSV Export Button */}
          <a
            href="/api/admin/enquiries/export"
            download
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-navy-900 font-bold text-xs shadow-sm transition-colors"
          >
            <Download className="w-4 h-4 text-brand-orange" />
            <span>Export CSV</span>
          </a>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 font-bold text-xs transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="my-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 my-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Total Enquiries</div>
          <div className="text-2xl font-black text-navy-950 mt-1">{totalCount}</div>
        </div>
        <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 shadow-sm">
          <div className="text-xs font-bold text-blue-700">New Leads</div>
          <div className="text-2xl font-black text-blue-900 mt-1">{newCount}</div>
        </div>
        <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 shadow-sm">
          <div className="text-xs font-bold text-amber-700">Contacted</div>
          <div className="text-2xl font-black text-amber-900 mt-1">{contactedCount}</div>
        </div>
        <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-200 shadow-sm">
          <div className="text-xs font-bold text-purple-700">Quoted</div>
          <div className="text-2xl font-black text-purple-900 mt-1">{quotedCount}</div>
        </div>
        <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 shadow-sm">
          <div className="text-xs font-bold text-emerald-700">Won / In Progress</div>
          <div className="text-2xl font-black text-emerald-900 mt-1">{wonCount}</div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, phone, ID, area..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {["All", "New", "Contacted", "Quoted", "Won", "Lost"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                selectedStatus === status
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">ID & Date</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Preferred Visit</th>
                <th className="py-3.5 px-4">Estimate</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((enq) => {
                  const style = STATUS_STYLES[enq.status] || STATUS_STYLES.New;
                  const cleanPhone = enq.phone.replace(/\D/g, "");
                  const whatsappPhone = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;
                  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                    `Hello ${enq.name}, this is Vyanktesh Construction regarding your quote request #${enq.id}.`
                  )}`;

                  return (
                    <tr key={enq.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* ID & Date */}
                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-navy-950 block">#{enq.id}</span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(enq.created_at).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>

                      {/* Customer Name & Phone */}
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-navy-950 block">{enq.name}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <a
                            href={`tel:+${whatsappPhone}`}
                            className="text-brand-orange hover:underline font-semibold"
                          >
                            +91 {enq.phone}
                          </a>
                        </div>
                        <span className="text-[10px] text-slate-400 block truncate max-w-[150px]">
                          {enq.email}
                        </span>
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-4 max-w-[200px]">
                        <span className="line-clamp-2 text-slate-700">
                          {enq.address || "Kandivali East, Mumbai"}
                        </span>
                      </td>

                      {/* Preferred Visit */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="font-semibold text-slate-800 block">
                          {enq.preferred_date || "Earliest"}
                        </span>
                        <span className="text-[10px] text-slate-500 block">
                          {enq.time_slot || "Anytime"}
                        </span>
                      </td>

                      {/* Estimate */}
                      <td className="py-3.5 px-4">
                        <span className="font-black text-navy-950 block">
                          {enq.total_estimate > 0
                            ? `₹${enq.total_estimate.toLocaleString("en-IN")}`
                            : "On Request"}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {enq.items?.length || 0} services
                        </span>
                      </td>

                      {/* Status Selector */}
                      <td className="py-3.5 px-4">
                        <select
                          value={enq.status}
                          disabled={isUpdatingStatus}
                          onChange={(e) =>
                            handleStatusChange(enq.id, e.target.value as EnquiryStatus)
                          }
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none ${style.bg} ${style.text} ${style.border}`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Quoted">Quoted</option>
                          <option value="Won">Won</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={`tel:+${whatsappPhone}`}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy-900"
                            title="Call customer"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>

                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                            title="Open WhatsApp chat"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>

                          <button
                            type="button"
                            onClick={() => openDetailsModal(enq)}
                            className="p-1.5 rounded-lg bg-navy-50 hover:bg-navy-100 text-navy-900"
                            title="View full enquiry & items"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No enquiries found matching your query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {activeModalEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              onClick={() => setActiveModalEnquiry(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold bg-navy-900 text-white px-2 py-0.5 rounded">
                #{activeModalEnquiry.id}
              </span>
              <span className="text-xs text-slate-400">
                Logged: {new Date(activeModalEnquiry.created_at).toLocaleString("en-IN")}
              </span>
            </div>

            <h2 className="text-xl font-black text-navy-950 mb-4">
              Enquiry Details – {activeModalEnquiry.name}
            </h2>

            {/* Customer Details Box */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs space-y-2 mb-6">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-400 block">Phone Number:</span>
                  <a
                    href={`tel:+91${activeModalEnquiry.phone}`}
                    className="font-bold text-navy-950 hover:text-brand-orange"
                  >
                    +91 {activeModalEnquiry.phone}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block">Email Address:</span>
                  <span className="font-semibold text-navy-950">{activeModalEnquiry.email}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block">Address / Locality:</span>
                <span className="font-semibold text-navy-950">
                  {activeModalEnquiry.address || "Kandivali East, Mumbai"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/60">
                <div>
                  <span className="text-slate-400 block">Preferred Date:</span>
                  <span className="font-semibold text-navy-950">
                    {activeModalEnquiry.preferred_date || "Earliest available"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Time Slot:</span>
                  <span className="font-semibold text-navy-950">
                    {activeModalEnquiry.time_slot || "Anytime"}
                  </span>
                </div>
              </div>

              {activeModalEnquiry.notes && (
                <div className="pt-2 border-t border-slate-200/60">
                  <span className="text-slate-400 block">Customer Special Instructions:</span>
                  <span className="text-slate-700 italic">{activeModalEnquiry.notes}</span>
                </div>
              )}
            </div>

            {/* Requested Items List */}
            <h3 className="text-sm font-bold text-navy-950 mb-2">
              Selected Services in Quote Cart:
            </h3>

            <div className="border border-slate-200 rounded-2xl overflow-hidden mb-6">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                  <tr>
                    <th className="p-3">Service</th>
                    <th className="p-3 text-center">Scope</th>
                    <th className="p-3 text-right">Estimate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeModalEnquiry.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-semibold text-navy-950">
                        {item.title}
                        {item.notes && (
                          <span className="block text-[11px] text-slate-400 italic font-normal">
                            Note: {item.notes}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center text-slate-600">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="p-3 text-right font-bold text-navy-950">
                        {item.price ? `₹${(item.price * item.quantity).toLocaleString("en-IN")}` : "On Request"}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50/80 font-bold">
                    <td colSpan={2} className="p-3 text-navy-950">
                      Total Calculated Base:
                    </td>
                    <td className="p-3 text-right text-brand-orange text-sm font-black">
                      {activeModalEnquiry.total_estimate > 0
                        ? `₹${activeModalEnquiry.total_estimate.toLocaleString("en-IN")}`
                        : "Custom"}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Admin Notes Section */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-navy-900 mb-1.5">
                Internal Admin Notes (Site visit logs, quotation status):
              </label>
              <textarea
                rows={3}
                value={modalAdminNotes}
                onChange={(e) => setModalAdminNotes(e.target.value)}
                placeholder="e.g. Site visited by Mr. Pawar. Laser measurement done. Revised quote ₹4.2L sent on WhatsApp."
                className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange text-slate-800"
              />
              <button
                type="button"
                onClick={handleSaveAdminNotes}
                disabled={isUpdatingStatus}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs hover:bg-navy-800 transition-colors"
              >
                <Save className="w-3.5 h-3.5 text-brand-orange" />
                <span>Save Internal Notes</span>
              </button>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:+91${activeModalEnquiry.phone}`}
                  className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Call Customer</span>
                </a>
                <a
                  href={`https://wa.me/91${activeModalEnquiry.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalEnquiry(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
