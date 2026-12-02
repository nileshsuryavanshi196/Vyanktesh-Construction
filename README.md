# Vyanktesh Construction – Web Application

A production-grade, mobile-first service marketplace web application for **Vyanktesh Construction**, a premier civil, interior, and fabrication contractor based in Kandivali East, Mumbai, Maharashtra, India.

> **Official Partnership**: Trusted by **Samarth Erector And Developer**  
> **Official Domain**: `vyankteshconstruction.in`  
> **Location**: Shop No. 4, Ground Floor, Akurli Road, Near WEH, Kandivali East, Mumbai 400101

---

## 🏗️ UX Concept: The Service Marketplace

Inspired by the clean browsing UX of Airbnb (visual service cards with image carousels, horizontal category strip, photo mosaic gallery, sticky booking panel), adapted specifically for home services:
1. **Browse Services**: 18 comprehensive services across 6 core categories.
2. **Quote Cart**: Select required scope/area (sq ft or units), add custom flat notes, and review estimated figures.
3. **Submit Free Enquiry**: Zero upfront charges. No online payments, cards, or UPI. A senior site engineer visits the property for physical laser measurements.
4. **Dual Email Notification**: Instantly sends full lead details to the business owner and a polite confirmation to the client.
5. **Admin Portal**: Password-protected dashboard with lead statuses, tap-to-call, WhatsApp click-to-chat, and CSV export.

---

## ⚡ Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS (custom dark navy `#0B192C` + vibrant orange `#F97316` branding)
- **Deployment**: Cloudflare Free Plan via `@opennextjs/cloudflare` adapter
- **Database**: Cloudflare D1 (SQL) with local zero-friction fallback for dev
- **Email**: Resend (free tier: 100 emails/day) with isolated swap-ready provider architecture
- **Spam Protection**: Cloudflare Turnstile + honeypot trap + per-IP rate limiting
- **Icons**: Lucide React

---

## 📁 Project Structure

```text
├── migrations/
│   └── 0001_initial.sql          # Cloudflare D1 SQL schema & indices
├── src/
│   ├── app/
│   │   ├── (static)/
│   │   │   ├── about/            # Company history & Samarth Erector partnership
│   │   │   ├── contact/          # Akurli Road office, phone, interactive map
│   │   │   ├── privacy/          # Privacy Policy (IT Act 2000 compliant)
│   │   │   └── terms/            # Terms of Service & BOQ quotation rules
│   │   ├── admin/
│   │   │   ├── login/            # Password authentication (/admin/login)
│   │   │   ├── page.tsx          # Protected admin dashboard
│   │   │   └── AdminDashboardClient.tsx
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   │   ├── login/        # Issues httpOnly admin session cookie
│   │   │   │   ├── logout/       # Revokes session cookie
│   │   │   │   ├── enquiries/export/ # Downloads CSV of all leads
│   │   │   │   └── enquiry/[id]/status/ # Updates enquiry status & internal notes
│   │   │   └── enquiry/          # Main enquiry route handler (validates, rate limits, saves to D1, emails)
│   │   ├── cart/                 # Quote Cart with quantity adjustments & subtotal
│   │   ├── checkout/             # Enquiry form with 10-digit Indian mobile check & Turnstile
│   │   ├── services/[slug]/      # Photo mosaic gallery, lightbox, FAQs, sticky panel
│   │   ├── thank-you/            # Confirmation with enquiry ID & prefilled WhatsApp link
│   │   ├── wishlist/             # Saved services via localStorage
│   │   ├── layout.tsx            # Root layout with LocalBusiness Schema.org JSON-LD
│   │   ├── page.tsx              # Home page with category filter & service cards
│   │   ├── robots.ts             # SEO robots rules
│   │   └── sitemap.ts            # Dynamic XML sitemap for all routes & services
│   ├── components/
│   │   ├── home/                 # CategoryBar, ServiceCard, TrustStrip, HowItWorks, Testimonials
│   │   ├── layout/               # Sticky Header, Footer with Kandivali details
│   │   ├── services/             # PhotoGrid, ImageLightbox, StickyBookingPanel
│   │   └── ui/                   # Cloudflare Turnstile widget
│   ├── context/
│   │   ├── CartContext.tsx       # localStorage Quote Cart state with SSR safety
│   │   └── WishlistContext.tsx   # localStorage Wishlist state
│   ├── data/
│   │   ├── business.ts           # Business info, Kandivali address, phone, WhatsApp
│   │   └── services.ts           # 18 services across 6 categories (single config)
│   └── lib/
│       ├── auth/                 # Admin session verification (Web Crypto HMAC)
│       ├── db/                   # Cloudflare D1 query layer with local dev fallback
│       ├── email/                # Resend provider & HTML email templates
│       └── security/             # Cloudflare Turnstile, honeypot & sliding rate limiter
├── open-next.config.ts           # OpenNext Cloudflare configuration
├── wrangler.jsonc                # Cloudflare Worker & D1 binding configuration
├── .env.example                  # Documented environment variables
└── package.json
```

---

## 🛠️ Local Development Setup

### 1. Prerequisites
- Node.js `v20+` or `v22+`
- npm `v10+`

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Application root URL | `http://localhost:3000` |
| `OWNER_EMAIL` | Business recipient for new leads | `info@vyankteshconstruction.in` |
| `OWNER_PHONE` | Direct calling line | `+919820000000` |
| `OWNER_WHATSAPP` | WhatsApp number with country code | `919820000000` |
| `RESEND_API_KEY` | Resend API key (free at resend.com) | `re_...` *(dev logger active if empty)* |
| `RESEND_FROM_EMAIL` | Sender email identity | `Vyanktesh Construction <onboarding@resend.dev>` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`| Cloudflare Turnstile Site Key | `1x00000000000000000000AA` *(Test key)* |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile Secret Key | `1x0000000000000000000000000000000AA` *(Test key)* |
| `ADMIN_PASSWORD` | Access key for `/admin` | `VyankteshAdmin2026!` |
| `ADMIN_SESSION_SECRET` | 32+ character signing secret | `super-secure-random-secret-key-32chars` |

### 4. Start Next.js Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.  
*(In local development outside Wrangler, the app automatically activates a resilient in-memory SQLite store with pre-seeded test enquiries and mock console email dispatch, allowing instant testing without external dependencies).*

---

## ☁️ Cloudflare D1 Database Setup

Cloudflare D1 is Cloudflare's native serverless SQL database with zero cold starts.

### 1. Create the D1 Database
Log in to Wrangler and create your database:
```bash
npx wrangler d1 create vyanktesh-db
```
Wrangler will output:
```text
[[d1_databases]]
binding = "DB"
database_name = "vyanktesh-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

### 2. Update `wrangler.jsonc`
Replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` in `wrangler.jsonc` with your real database ID.

### 3. Run Database Migrations
Apply the initial schema to both local and remote D1:
```bash
# Local D1 simulation (for wrangler dev preview)
npm run d1:migrate:local

# Production Cloudflare D1 database
npm run d1:migrate:remote
```

---

## 🚀 Deployment to Cloudflare Free Plan

Using `@opennextjs/cloudflare`, Next.js 15 is compiled into an optimized Cloudflare Worker with standard Node.js compatibility (`nodejs_compat`).

### 1. Preview with Cloudflare Worker Locally
```bash
npm run preview
```

### 2. Deploy to Cloudflare
```bash
npm run deploy
```

### 3. Configure Secrets on Cloudflare
Set your production environment secrets in the Cloudflare Dashboard (**Workers & Pages > vyanktesh-construction > Settings > Variables**), or using Wrangler:
```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put ADMIN_SESSION_SECRET
```

---

## 🌐 Custom Domain Setup (`vyankteshconstruction.in`)

To route `vyankteshconstruction.in` to your deployed Cloudflare Worker:

1. **Add Domain to Cloudflare**:
   - In Cloudflare Dashboard, click **Add a Domain** and enter `vyankteshconstruction.in`.
   - Update nameservers at your registrar (e.g. GoDaddy, Hostinger, Namecheap) to the assigned Cloudflare nameservers.
2. **Assign Custom Domain to Worker**:
   - Go to **Workers & Pages** > Click `vyanktesh-construction`.
   - Navigate to **Settings** > **Domains & Routes** > **Add** > **Custom Domain**.
   - Enter `vyankteshconstruction.in` (and optionally `www.vyankteshconstruction.in`).
   - Cloudflare will provision a free SSL/TLS certificate automatically.
3. **DNS Records**:
   - Cloudflare automatically manages the apex and www CNAME records pointing to your Worker.
   - Ensure SSL/TLS encryption mode is set to **Full** or **Strict**.

---

## 🧪 Verification & Testing Checklist

- [x] **Category Filter & Search**: Click "Modular Kitchen" or "Fabrication Work" on the category strip; verify listings update smoothly.
- [x] **Service Detail & Lightbox**: Open any listing (e.g., `/services/high-gloss-acrylic-modular-kitchen`). Click "Show all photos" to test full-screen lightbox navigation (keyboard arrows and Escape key).
- [x] **Quote Cart Functionality**: Add 2 services to the cart with custom area quantities (e.g., 650 sq ft). Open `/cart` and verify line subtotal updates and persistence after browser refresh.
- [x] **Form Submission**:
  - Fill in Name: `Rajesh Sharma`
  - Phone: `9820012345` (valid 10-digit Indian number)
  - Address: `Thakur Village, Kandivali East`
  - Turnstile verification passes.
  - Submit form.
- [x] **Thank You Confirmation**: Redirects to `/thank-you?id=ENQ-XXXX-XXXX` with festive confetti, enquiry ID badge, and one-click WhatsApp prefilled button.
- [x] **Owner Email Notification**: Verified dispatch containing lead details, customer telephone, address, items table, and tap-to-call link.
- [x] **Customer Confirmation Email**: Polite recap sent to customer email with business contact info.
- [x] **D1 Database Row**: Enquiry saved with `status = 'New'` and `email_status = 'sent'`.
- [x] **Admin Authentication**: Access `/admin`, enter password `VyankteshAdmin2026!`, update status to `Contacted`, add internal notes, and click **Export CSV** to verify downloaded lead sheet.
