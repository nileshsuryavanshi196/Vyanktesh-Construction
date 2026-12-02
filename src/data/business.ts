export interface BusinessConfig {
  name: string;
  legalName: string;
  tagline: string;
  endorsement: string;
  description: string;
  logoUrl: string;
  address: {
    street: string;
    locality: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    landmark: string;
    full: string;
  };
  contact: {
    phone: string;
    phoneFormatted: string;
    secondaryPhone: string;
    secondaryPhoneFormatted: string;
    whatsappNumber: string;
    whatsappFormatted: string;
    email: string;
    supportEmail: string;
  };
  hours: {
    days: string;
    timings: string;
    sunday: string;
  };
  stats: {
    yearsOfExperience: string;
    projectsCompleted: string;
    googleRating: number;
    reviewsCount: number;
    satisfiedClients: string;
  };
  serviceAreas: string[];
  ourServices: string[];
  builderClients: {
    name: string;
    engagementType: string;
    scope: string;
  }[];
  notableProjects: {
    title: string;
    location: string;
    category: string;
    summary: string;
  }[];
  socialLinks: {
    googleBusiness: string;
    instagram?: string;
    facebook?: string;
  };
}

export const BUSINESS: BusinessConfig = {
  name: "Vyanktesh Construction",
  legalName: "Vyanktesh Construction & Interior Works",
  tagline: "Civil, Turnkey Interior & Architectural Fabrication Contractors",
  endorsement: "Trusted by Samarth Erector And Developer",
  description:
    "Vyanktesh Construction is a trusted civil, interior, and fabrication contracting company based in Kandivali East, Mumbai (400101). We specialize in turnkey residential & commercial interiors, modular kitchens, MS/SS safety grills & polycarbonate terrace sheds, custom carpentry, concealed plumbing, and precision vitrified tile & Italian marble laying across Kandivali and Greater Mumbai.",
  logoUrl: "/images/vyanktesh-logo.jpg",
  address: {
    street: "Shop No. 4, Ground Floor, Akurli Road",
    locality: "Near Western Express Highway",
    area: "Kandivali East",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400101",
    country: "India",
    landmark: "Close to Thakur Complex & Akurli Metro Station",
    full: "Shop No. 4, Ground Floor, Akurli Road, Near WEH, Kandivali East, Mumbai 400101, Maharashtra, India",
  },
  contact: {
    phone: "+919004480339",
    phoneFormatted: "+91 90044 80339",
    secondaryPhone: "+919702346277",
    secondaryPhoneFormatted: "+91 97023 46277",
    whatsappNumber: "919004480339",
    whatsappFormatted: "+91 90044 80339",
    email: "info@vyankteshconstruction.in",
    supportEmail: "support@vyankteshconstruction.in",
  },
  hours: {
    days: "Monday - Saturday",
    timings: "9:00 AM - 8:30 PM",
    sunday: "Site Visits By Prior Appointment",
  },
  stats: {
    yearsOfExperience: "15+",
    projectsCompleted: "650+",
    googleRating: 4.9,
    reviewsCount: 184,
    satisfiedClients: "98%",
  },
  serviceAreas: [
    "Kandivali East (Thakur Village, Thakur Complex, Lokhandwala)",
    "Kandivali West (Mahavir Nagar, Charkop)",
    "Borivali East & West",
    "Malad East & West (Mindspace, Dindoshi)",
    "Goregaon East & West",
    "Andheri East & West",
    "Dahisar & Mira Road",
    "Across Greater Mumbai & Suburbs",
  ],
  ourServices: [
    "R.C.C. Structure With Lock And Key",
    "Building Repair And Maintenance",
    "Renovation And Restoration",
    "Structure Repairs",
    "Polymer Treatment And Micro Grouting",
    "Jacketing And Injection Grouting",
    "Epoxy And Injection Grouting",
    "Waterproofing Plaster",
    "Cement Based Waterproofing",
    "Membrane Waterproofing",
    "Crystalline Waterproofing",
    "Polymer Coating Waterproofing",
    "Exterior Waterproofing",
    "External Painting",
    "Internal Painting",
    "Civil Work",
    "Concreting (R.C.C.)",
    "Masonry Work",
    "Paver Block & Tiling",
    "Concealed, Open & Exterior Plumbing Work",
    "All Fabrication Work",
    "All Electrician Work",
    "All Painting Work",
    "All Carpenter Work",
    "All Construction Services Provided",
  ],
  builderClients: [
    {
      name: "Samarth Erector And Developer",
      engagementType: "Builder Work-Order Client",
      scope:
        "Trusted by Samarth Erector And Developer for civil, R.C.C. masonry, waterproofing, plastering, and interior finishing works awarded under formal builder work orders.",
    },
    {
      name: "K. K. Krishanan Builder",
      engagementType: "Builder Work-Order Client",
      scope:
        "Executing residential and commercial building construction, structural works, tiling, plumbing, and finishing packages awarded on work orders by the builder.",
    },
    {
      name: "Ashwini Infrastructure Pvt. Ltd.",
      engagementType: "Infrastructure Work-Order Client",
      scope:
        "Executing R.C.C. structural work, external compound development, paver block installation, waterproofing, and maintenance works under corporate work orders.",
    },
  ],
  notableProjects: [
    {
      title: "Gold Coin Co-operative Housing Society",
      location: "Thakur Complex, Kandivali East, Mumbai",
      category: "Society Building Repair & Waterproofing",
      summary:
        "Completed comprehensive building repair, structural plaster restoration, polymer waterproofing, and society maintenance works.",
    },
    {
      title: "Adarsh Building (CHS)",
      location: "Vile Parle, Mumbai",
      category: "Society Repair, Restoration & Painting",
      summary:
        "Executed cooperative housing society structural repairs, crack grouting, exterior waterproofing, and weather-shield building painting.",
    },
    {
      title: "Windflower & Sunflower Twin Residential Towers (2 Buildings)",
      location: "Opposite IT Park, Goregaon East, Mumbai",
      category: "Multi-Building Rehabilitation & Painting",
      summary:
        "Delivered exterior structural repair, terrace & facade waterproofing, and full building maintenance across the Windflower and Sunflower towers.",
    },
  ],
  socialLinks: {
    googleBusiness:
      "https://www.google.com/search?q=Vyanktesh+Construction&stick=H4sIAAAAAAAA_-NgU1I1qDBOSjVPMrcwMDVLM0uysDC3MqhINLc0N0wysTA0STNMtDSwXMQqFlaZmJddklqcoeCcn1dcUlSaXJKZnwcAoSNpGEIAAAA&hl=en",
  },
};
