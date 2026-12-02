import { getCloudflareContext } from "@opennextjs/cloudflare";

export type EnquiryStatus = "New" | "Contacted" | "Quoted" | "Won" | "Lost";
export type EmailStatus = "pending" | "sent" | "failed";

export interface EnquiryItemRecord {
  id?: number;
  enquiry_id: string;
  service_id: string;
  title: string;
  quantity: number;
  unit: string;
  price: number | null;
  notes?: string;
}

export interface EnquiryRecord {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  preferred_date?: string;
  time_slot?: string;
  notes?: string;
  status: EnquiryStatus;
  total_estimate: number;
  email_status: EmailStatus;
  admin_notes?: string;
  items?: EnquiryItemRecord[];
}

// In-memory fallback storage for local development when outside Cloudflare D1 environment
const localEnquiriesStore: Map<string, EnquiryRecord> = new Map();
const localItemsStore: EnquiryItemRecord[] = [];

// Seed sample enquiries in local store if empty so admin dashboard has data immediately
if (localEnquiriesStore.size === 0) {
  const sample1Id = "ENQ-202611-1001";
  const sample1: EnquiryRecord = {
    id: sample1Id,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    name: "Rajesh Sharma",
    phone: "9820123456",
    email: "rajesh.sharma@example.com",
    address: "B-402, Evershine Millennium Paradise, Thakur Village, Kandivali East",
    preferred_date: "2026-11-28",
    time_slot: "Morning (9:00 AM - 12:00 PM)",
    notes: "Need full turnkey renovation for our 2BHK flat. Want to check modular kitchen and false ceiling.",
    status: "New",
    total_estimate: 850000,
    email_status: "sent",
    admin_notes: "High priority lead from Thakur Village. Follow up by 10 AM.",
  };
  localEnquiriesStore.set(sample1Id, sample1);
  localItemsStore.push(
    {
      id: 1,
      enquiry_id: sample1Id,
      service_id: "interior-turnkey-flat",
      title: "Complete Turnkey Home Interior Renovation",
      quantity: 750,
      unit: "per sq ft",
      price: 1150,
      notes: "Living room, 2 bedrooms, and kitchen false ceiling.",
    },
    {
      id: 2,
      enquiry_id: sample1Id,
      service_id: "kitchen-acrylic-modular",
      title: "High-Gloss Acrylic Modular Kitchen Setup",
      quantity: 65,
      unit: "per sq ft",
      price: 1750,
      notes: "L-shape layout with Hafele soft-close fittings.",
    }
  );

  const sample2Id = "ENQ-202611-1002";
  const sample2: EnquiryRecord = {
    id: sample2Id,
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    name: "Pooja Mehta",
    phone: "9892098765",
    email: "pooja.mehta@example.com",
    address: "Flat 1204, Whispering Palms, Lokhandwala, Kandivali East",
    preferred_date: "2026-11-30",
    time_slot: "Evening (4:00 PM - 8:00 PM)",
    notes: "Balcony safety grill and terrace shed installation for high-rise flat.",
    status: "Contacted",
    total_estimate: 42000,
    email_status: "sent",
    admin_notes: "Called Pooja. Site visit scheduled for Saturday 5 PM.",
  };
  localEnquiriesStore.set(sample2Id, sample2);
  localItemsStore.push({
    id: 3,
    enquiry_id: sample2Id,
    service_id: "fab-safety-grills",
    title: "Heavy-Duty Window & Balcony Safety Grills",
    quantity: 150,
    unit: "per sq ft",
    price: 280,
    notes: "Dual powder coated box grills.",
  });
}

/**
 * Safe accessor for Cloudflare D1 Database binding
 */
function getD1Database(): any | null {
  try {
    const ctx = getCloudflareContext();
    if (ctx && ctx.env && (ctx.env as any).DB) {
      return (ctx.env as any).DB;
    }
  } catch {
    // Expected when running inside standard Next.js dev server without Wrangler
  }
  return null;
}

export async function createEnquiry(
  enquiry: {
    id: string;
    name: string;
    phone: string;
    email: string;
    address?: string;
    preferred_date?: string;
    time_slot?: string;
    notes?: string;
    total_estimate: number;
    email_status?: EmailStatus;
  },
  items: {
    service_id: string;
    title: string;
    quantity: number;
    unit: string;
    price: number | null;
    notes?: string;
  }[]
): Promise<string> {
  const db = getD1Database();
  const createdAt = new Date().toISOString();
  const emailStatus: EmailStatus = enquiry.email_status || "pending";

  if (db) {
    // 1. Insert into Cloudflare D1
    await db
      .prepare(
        `INSERT INTO enquiries (id, created_at, name, phone, email, address, preferred_date, time_slot, notes, status, total_estimate, email_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`
      )
      .bind(
        enquiry.id,
        createdAt,
        enquiry.name,
        enquiry.phone,
        enquiry.email,
        enquiry.address || null,
        enquiry.preferred_date || null,
        enquiry.time_slot || null,
        enquiry.notes || null,
        enquiry.total_estimate,
        emailStatus
      )
      .run();

    // 2. Insert items
    for (const item of items) {
      await db
        .prepare(
          `INSERT INTO enquiry_items (enquiry_id, service_id, title, quantity, unit, price, notes)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          enquiry.id,
          item.service_id,
          item.title,
          item.quantity,
          item.unit,
          item.price,
          item.notes || null
        )
        .run();
    }
  } else {
    // Local In-Memory Fallback
    const record: EnquiryRecord = {
      id: enquiry.id,
      created_at: createdAt,
      name: enquiry.name,
      phone: enquiry.phone,
      email: enquiry.email,
      address: enquiry.address,
      preferred_date: enquiry.preferred_date,
      time_slot: enquiry.time_slot,
      notes: enquiry.notes,
      status: "New",
      total_estimate: enquiry.total_estimate,
      email_status: emailStatus,
    };
    localEnquiriesStore.set(enquiry.id, record);

    items.forEach((item, index) => {
      localItemsStore.push({
        id: localItemsStore.length + index + 1,
        enquiry_id: enquiry.id,
        service_id: item.service_id,
        title: item.title,
        quantity: item.quantity,
        unit: item.unit,
        price: item.price,
        notes: item.notes,
      });
    });
  }

  return enquiry.id;
}

export async function updateEnquiryEmailStatus(id: string, status: EmailStatus): Promise<void> {
  const db = getD1Database();
  if (db) {
    await db.prepare(`UPDATE enquiries SET email_status = ? WHERE id = ?`).bind(status, id).run();
  } else {
    const record = localEnquiriesStore.get(id);
    if (record) {
      record.email_status = status;
      localEnquiriesStore.set(id, record);
    }
  }
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  adminNotes?: string
): Promise<void> {
  const db = getD1Database();
  if (db) {
    if (adminNotes !== undefined) {
      await db
        .prepare(`UPDATE enquiries SET status = ?, admin_notes = ? WHERE id = ?`)
        .bind(status, adminNotes, id)
        .run();
    } else {
      await db.prepare(`UPDATE enquiries SET status = ? WHERE id = ?`).bind(status, id).run();
    }
  } else {
    const record = localEnquiriesStore.get(id);
    if (record) {
      record.status = status;
      if (adminNotes !== undefined) {
        record.admin_notes = adminNotes;
      }
      localEnquiriesStore.set(id, record);
    }
  }
}

export async function getAllEnquiries(search?: string, statusFilter?: string): Promise<EnquiryRecord[]> {
  const db = getD1Database();

  if (db) {
    let query = `SELECT * FROM enquiries ORDER BY created_at DESC`;
    const params: any[] = [];

    if (statusFilter && statusFilter !== "All") {
      query = `SELECT * FROM enquiries WHERE status = ? ORDER BY created_at DESC`;
      params.push(statusFilter);
    }

    const { results } = await db.prepare(query).bind(...params).all();
    const enquiries = (results || []) as EnquiryRecord[];

    // Fetch items for each enquiry
    for (const enq of enquiries) {
      const itemsRes = await db
        .prepare(`SELECT * FROM enquiry_items WHERE enquiry_id = ?`)
        .bind(enq.id)
        .all();
      enq.items = (itemsRes.results || []) as EnquiryItemRecord[];
    }

    if (search && search.trim()) {
      const q = search.toLowerCase();
      return enquiries.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.phone.includes(q) ||
          e.email.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q) ||
          (e.address && e.address.toLowerCase().includes(q))
      );
    }

    return enquiries;
  }

  // Local fallback
  let list = Array.from(localEnquiriesStore.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  if (statusFilter && statusFilter !== "All") {
    list = list.filter((e) => e.status === statusFilter);
  }

  if (search && search.trim()) {
    const q = search.toLowerCase();
    list = list.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.phone.includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        (e.address && e.address.toLowerCase().includes(q))
    );
  }

  // Attach items
  return list.map((e) => ({
    ...e,
    items: localItemsStore.filter((item) => item.enquiry_id === e.id),
  }));
}

export async function getEnquiryById(id: string): Promise<EnquiryRecord | null> {
  const db = getD1Database();

  if (db) {
    const enq = await db.prepare(`SELECT * FROM enquiries WHERE id = ?`).bind(id).first();
    if (!enq) return null;

    const itemsRes = await db.prepare(`SELECT * FROM enquiry_items WHERE enquiry_id = ?`).bind(id).all();
    return {
      ...(enq as EnquiryRecord),
      items: (itemsRes.results || []) as EnquiryItemRecord[],
    };
  }

  const enq = localEnquiriesStore.get(id);
  if (!enq) return null;
  return {
    ...enq,
    items: localItemsStore.filter((item) => item.enquiry_id === id),
  };
}
