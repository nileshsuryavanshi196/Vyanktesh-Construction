import type { Metadata } from "next";
import "./globals.css";
import { BUSINESS } from "@/data/business";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingQuoteBar } from "@/components/layout/FloatingQuoteBar";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://vyankteshconstruction.in"),
  title: {
    default: "Vyanktesh Construction | Civil, Interior & Fabrication in Kandivali East, Mumbai",
    template: "%s | Vyanktesh Construction",
  },
  description:
    "Leading civil, turnkey interior, and fabrication contractor in Kandivali East, Mumbai. Specializing in modular kitchens, safety grills, vitrified tiling, carpentry, and plumbing. Trusted by Samarth Erector And Developer.",
  keywords: [
    "Civil Contractor Kandivali East",
    "Turnkey Interior Renovation Mumbai",
    "Modular Kitchen Kandivali",
    "Fabrication Safety Grills Borivali",
    "Tiles Contractor Mumbai",
    "Plumbing Work Kandivali East",
    "Carpenter Work Mumbai",
    "Samarth Erector And Developer",
    "Vyanktesh Construction",
  ],
  authors: [{ name: "Vyanktesh Construction" }],
  creator: "Vyanktesh Construction",
  icons: {
    icon: "/images/vyanktesh-logo.jpg",
    apple: "/images/vyanktesh-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vyankteshconstruction.in",
    siteName: "Vyanktesh Construction",
    title: "Vyanktesh Construction | Civil, Interior & Fabrication in Kandivali East, Mumbai",
    description:
      "Premier home contracting services in Mumbai. Build your Quote Cart and get a free on-site consultation.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Vyanktesh Construction Interior & Civil Works Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyanktesh Construction | Mumbai Civil & Interior Specialists",
    description: "Browse home services, build your Quote Cart, and book a free site survey in Kandivali East.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    telephone: BUSINESS.contact.phone,
    email: BUSINESS.contact.email,
    url: "https://vyankteshconstruction.in",
    logo: "https://vyankteshconstruction.in/images/vyanktesh-logo.jpg",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    description: BUSINESS.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.area,
      addressRegion: "Maharashtra",
      postalCode: BUSINESS.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "19.2056",
      longitude: "72.8681",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:30",
      },
    ],
    priceRange: "₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "184",
    },
    areaServed: BUSINESS.serviceAreas,
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-white text-navy-950 antialiased selection:bg-brand-orange selection:text-white">
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingQuoteBar />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
