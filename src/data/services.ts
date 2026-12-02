export type ServiceCategory =
  | "Building & Society Repair"
  | "Waterproofing & Painting"
  | "Interior Work"
  | "Fabrication Work"
  | "Plumbing Work"
  | "Carpenter Work"
  | "Modular Kitchen"
  | "Tiles Work";

export interface ServiceGalleryImage {
  url: string;
  alt: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  longDescription: string;
  startingPrice: number | null; // null for "Price on request"
  unit: "per sq ft" | "per running ft" | "per visit" | "per point" | "per job" | "Price on request";
  durationEstimate: string;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  whatsIncluded: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  coverImage: string;
  galleryImages: ServiceGalleryImage[];
  tags: string[];
  serviceAreas: string[];
}

export const SERVICE_CATEGORIES: {
  id: ServiceCategory;
  name: string;
  description: string;
  iconName: string;
}[] = [
  {
    id: "Building & Society Repair",
    name: "Building & Society Repair",
    description: "R.C.C. lock & key structures, structural repairs, jacketing, civil & paver block work",
    iconName: "Building2",
  },
  {
    id: "Waterproofing & Painting",
    name: "Waterproofing & Painting",
    description: "Society external painting, polymer/epoxy grouting, membrane & crystalline waterproofing",
    iconName: "Droplets",
  },
  {
    id: "Interior Work",
    name: "Interior Work",
    description: "Turnkey 1BHK, 2BHK, 3BHK interiors, false ceilings, electrician & internal painting",
    iconName: "Home",
  },
  {
    id: "Fabrication Work",
    name: "Fabrication Work",
    description: "Safety grills, MS/SS gates, balconies, railings & structural sheds",
    iconName: "Hammer",
  },
  {
    id: "Modular Kitchen",
    name: "Modular Kitchen",
    description: "Acrylic, PU & laminate modular layouts with Hafele/Hettich hardware",
    iconName: "UtensilsCrossed",
  },
  {
    id: "Carpenter Work",
    name: "Carpenter Work",
    description: "Custom wardrobes, hydraulic beds, TV units & door frame installations",
    iconName: "Axe",
  },
  {
    id: "Tiles Work",
    name: "Tiles Work",
    description: "Vitrified floor tiling, Italian marble laying, bathroom & kitchen dados",
    iconName: "Grid",
  },
  {
    id: "Plumbing Work",
    name: "Plumbing Work",
    description: "Complete concealed plumbing, bathroom fixtures, drainage & leak detection",
    iconName: "Wrench",
  },
];

export const SERVICES: ServiceItem[] = [
  // ==========================================
  // 0A. BUILDING & SOCIETY REPAIR (3 items)
  // ==========================================
  {
    id: "society-building-repair-maintenance",
    slug: "society-building-repair-structural-restoration",
    category: "Building & Society Repair",
    title: "Society Building Repair, Structural Jacketing & Restoration",
    shortDescription:
      "Complete co-operative housing society repairs, structural RCC repairs, column jacketing, polymer treatment & micro grouting.",
    longDescription:
      "Specialized structural rehabilitation and society building maintenance across Kandivali East and Greater Mumbai. Our engineering teams execute R.C.C. column and beam jacketing, rust-passivating rebar treatment, polymer-modified repair mortar plastering, micro grouting, and epoxy injection grouting for aging cooperative housing society buildings.",
    startingPrice: null,
    unit: "Price on request",
    durationEstimate: "15 - 60 working days",
    rating: 4.96,
    reviewsCount: 44,
    featured: true,
    whatsIncluded: [
      "Complete building external facade inspection & structural audit assistance",
      "Chipped RCC spalling concrete removal & steel rebar rust-converter coating",
      "Polymer treatment, micro grouting, epoxy injection & RCC column jacketing",
      "Double-coat waterproofing plaster (sand-faced / sponge finish) with fibers",
      "Full bamboo/steel scaffolding erection with green safety net protection",
      "Society compound paver block restoration, drainage & exterior plumbing upgrade",
    ],
    processSteps: [
      { step: 1, title: "Structural Tapping & Survey", description: "Identifying hollow plaster, cracks, and corroded RCC members." },
      { step: 2, title: "Scaffolding & Chipping", description: "Erecting safe netted scaffolding and exposing corroded reinforcement." },
      { step: 3, title: "Polymer & Jacketing Repair", description: "Applying SBR polymer bond coat, micro-concrete jacketing, and grouting." },
      { step: 4, title: "Waterproof Plaster & Coat", description: "Finishing with crack-resistant plaster and weather-shield paint." },
    ],
    faqs: [
      { question: "Do you undertake full CHS society tender works?", answer: "Yes, we handle end-to-end Cooperative Housing Society repair, structural restoration, waterproofing, and external building painting projects." },
      { question: "What grouting techniques do you use for cracks?", answer: "We perform Polymer Micro Grouting, Epoxy Injection Grouting, and Cementitious Pressure Grouting depending on structural crack width." },
    ],
    coverImage: "/images/services/society-building-repair.jpg",
    galleryImages: [
      { url: "/images/services/society-building-repair.jpg", alt: "Mumbai cooperative housing society building undergoing structural repair and external painting on scaffolding" },
      { url: "/images/services/terrace-waterproofing.jpg", alt: "Society terrace slab polymer waterproofing and fiberglass mesh application" },
      { url: "/images/services/paver-block-rcc.jpg", alt: "Society compound interlocking paver block and RCC civil masonry restoration" },
      { url: "/images/services/seepage-drainage-repair.jpg", alt: "Building exterior drainage stack and structural moisture inspection" },
    ],
    tags: ["Building Repair", "Society Repair", "Structure Repairs", "Jacketing", "Epoxy Grouting", "Micro Grouting"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon", "Andheri"],
  },
  {
    id: "rcc-lock-and-key-construction",
    slug: "rcc-structure-with-lock-and-key-civil-work",
    category: "Building & Society Repair",
    title: "R.C.C. Structure With Lock & Key, Civil & Masonry Work",
    shortDescription:
      "Turnkey R.C.C. concreting, brick/AAC block masonry, plastering, electrician wiring, plumbing & lock-and-key building delivery.",
    longDescription:
      "From foundation excavation to lock-and-key handover, Vyanktesh Construction delivers complete R.C.C. structural construction, concreting, AAC/brick masonry, waterproofing plaster, concealed/open plumbing, all electrician work, fabrication, and carpentry under a single accountable contractor.",
    startingPrice: 1650,
    unit: "per sq ft",
    durationEstimate: "3 - 9 months",
    rating: 4.94,
    reviewsCount: 28,
    whatsIncluded: [
      "Complete R.C.C. concreting, shuttering, and TMT steel bar bending",
      "Brickwork / AAC block masonry & double-coat cement plastering",
      "Concealed, open & exterior plumbing plus all electrician wiring & DB work",
      "Waterproofing of sunken slabs, terraces, and overhead water tanks",
      "Flooring, tiling, paver blocks, fabrication gates, doors & painting",
    ],
    processSteps: [
      { step: 1, title: "Drawing & BOQ Finalization", description: "Reviewing structural drawings, material specs, and milestone schedule." },
      { step: 2, title: "R.C.C. & Masonry Execution", description: "Strict concrete mix quality, curing, and plumb masonry walls." },
      { step: 3, title: "MEP & Waterproofing", description: "Installing plumbing lines, electrical conduits, and multi-stage waterproofing." },
      { step: 4, title: "Lock & Key Handover", description: "Complete tiling, painting, fixtures, and ready-to-occupy handover." },
    ],
    faqs: [
      { question: "What does Lock and Key construction include?", answer: "It covers everything from R.C.C. superstructure and masonry to plumbing, electrical, tiling, carpentry, fabrication, and final painting." },
      { question: "Do you provide structural & civil repairs for individual bungalows or shops?", answer: "Yes, we handle bungalows, row houses, commercial galas, and society structures across Mumbai." },
    ],
    coverImage: "/images/services/paver-block-rcc.jpg",
    galleryImages: [
      { url: "/images/services/paver-block-rcc.jpg", alt: "RCC civil masonry boundary wall, steps, and interlocking paver block compound work" },
      { url: "/images/services/society-building-repair.jpg", alt: "Multi-storey RCC structure repair and plaster restoration" },
      { url: "/images/services/concealed-plumbing.jpg", alt: "Concealed plumbing and masonry wall chasing during civil work" },
      { url: "/images/services/vitrified-tile-flooring.jpg", alt: "Finish floor tiling work inside newly built RCC structure" },
    ],
    tags: ["RCC Structure", "Lock And Key", "Civil Work", "Concreting", "Masonry Work", "Paver Block"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Dahisar", "Mira Road"],
  },
  {
    id: "civil-paver-electrician-work",
    slug: "paver-block-civil-masonry-and-electrician-work",
    category: "Building & Society Repair",
    title: "Paver Block Laying, Civil Masonry & All Electrician Work",
    shortDescription:
      "Heavy-duty society driveway paver blocks, compound walls, civil alterations, and complete licensed electrician work.",
    longDescription:
      "Upgrade your housing society compound, parking bay, or apartment interiors with interlocking heavy-duty paver blocks, precision civil masonry, waterproofing plaster, and complete electrician services including MCB distribution boards, concealed copper wiring (Polycab/Finolex), earthing, and society common-area lighting.",
    startingPrice: 95,
    unit: "per sq ft",
    durationEstimate: "4 - 12 working days",
    rating: 4.9,
    reviewsCount: 35,
    whatsIncluded: [
      "Excavation, sub-base compaction, and sand-bed leveling for paver blocks",
      "60mm / 80mm heavy-traffic interlocking paver block installation & tiling",
      "Compound wall masonry, storm-water chamber covers & ramp concreting",
      "All electrician work: concealed wiring, modular switches, inverter & DB setup",
      "Vibration compaction & silica sand joint locking for zero paver sinking",
    ],
    processSteps: [
      { step: 1, title: "Level & Slope Survey", description: "Setting rainwater drainage gradients across the society compound." },
      { step: 2, title: "Sub-Base Compaction", description: "Laying crushed aggregate and compacted river sand bedding." },
      { step: 3, title: "Paver & Civil Execution", description: "Interlocking paver pattern placement and kerbstones grouting." },
      { step: 4, title: "Electrical Testing", description: "Megger insulation testing and load balancing for all circuits." },
    ],
    faqs: [
      { question: "Can the paver blocks handle car and tanker loads?", answer: "Yes, we use M35/M40 grade 80mm heavy-duty interlocking pavers suitable for society driveways and water tankers." },
      { question: "Do you handle standalone electrical rewiring for flats?", answer: "Yes, our electricians execute complete flat rewiring, LED fixture installation, and safety MCB/RCCB upgrades." },
    ],
    coverImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "/images/services/paver-block-rcc.jpg", alt: "Interlocking paver block installation in society driveway with RCC masonry" },
      { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80", alt: "Civil and structural site work execution by Vyanktesh Construction" },
      { url: "/images/services/vitrified-tile-flooring.jpg", alt: "Exterior and interior tiling work with precision leveling" },
    ],
    tags: ["Paver Block", "Tiling", "Civil Work", "Masonry", "Electrician Work"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon"],
  },

  // ==========================================
  // 0B. WATERPROOFING & PAINTING (3 items)
  // ==========================================
  {
    id: "waterproofing-complete-solutions",
    slug: "terrace-polymer-membrane-crystalline-waterproofing",
    category: "Waterproofing & Painting",
    title: "Polymer, Membrane, Crystalline & Cement Waterproofing",
    shortDescription:
      "Complete terrace, exterior wall, sunken toilet & tank waterproofing: Polymer Coating, Membrane, Crystalline, Cement & Waterproofing Plaster.",
    longDescription:
      "Permanent seepage protection engineered for Mumbai's extreme monsoons. Vyanktesh Construction executes all specialized waterproofing systems: Polymer Coating Waterproofing, APP/PU Membrane Waterproofing, Crystalline Deep-Penetrating Waterproofing, Cement-Based Waterproofing, Exterior Waterproofing, and Waterproofing Plaster with brickbat coba or reflective heat-shield topcoats.",
    startingPrice: 75,
    unit: "per sq ft",
    durationEstimate: "4 - 10 working days",
    rating: 4.95,
    reviewsCount: 53,
    featured: true,
    whatsIncluded: [
      "Surface cleaning, crack V-grooving, and polymer-modified mortar sealing",
      "Choice of Polymer Coating, Membrane, Crystalline, or Cement-Based system",
      "Fiberglass mesh reinforcement over parapet junctions and slab corners",
      "Waterproofing plaster and injection grouting for porous concrete honeycombs",
      "48-hour standing water ponding test and up to 5-year leakage warranty",
    ],
    processSteps: [
      { step: 1, title: "Moisture & Crack Mapping", description: "Locating capillary seepage paths on terraces, dead walls, and toilets." },
      { step: 2, title: "Injection Grouting", description: "Pumping epoxy/PU/cement micro-grout into slab voids and joints." },
      { step: 3, title: "Multi-Coat Waterproofing", description: "Applying reinforced polymer, membrane, or crystalline coats." },
      { step: 4, title: "Ponding Verification", description: "Flood testing slab surfaces before protective screed or tiling." },
    ],
    faqs: [
      { question: "Which waterproofing is best for an old society terrace?", answer: "Reinforced elastomeric polymer coating with fiberglass mesh or APP membrane waterproofing provides flexible crack-bridging durability for old terraces." },
      { question: "Do you stop seepage coming through exterior building walls?", answer: "Yes, we apply exterior waterproofing plaster, crack-sealant, and elastomeric exterior coatings from scaffolding." },
    ],
    coverImage: "/images/services/terrace-waterproofing.jpg",
    galleryImages: [
      { url: "/images/services/terrace-waterproofing.jpg", alt: "Polymer waterproofing coating over reinforced fiberglass mesh on Mumbai terrace slab" },
      { url: "/images/services/seepage-drainage-repair.jpg", alt: "Exterior wall seepage inspection and moisture scanning" },
      { url: "/images/services/society-building-repair.jpg", alt: "Exterior building waterproofing plaster and scaffolding work" },
      { url: "/images/services/concealed-plumbing.jpg", alt: "Internal bathroom plumbing and sunken slab waterproofing preparation" },
    ],
    tags: ["Waterproofing", "Polymer Coating", "Membrane", "Crystalline", "Cement Waterproofing", "Exterior Waterproofing"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon", "Andheri"],
  },
  {
    id: "building-external-painting",
    slug: "building-external-weatherproof-painting-work",
    category: "Waterproofing & Painting",
    title: "Society Building External Painting & Exterior Waterproofing",
    shortDescription:
      "High-rise housing society exterior building painting using Asian Paints Apex Ultima, crack-fill elastomers & safe scaffolding.",
    longDescription:
      "Protect your building's concrete facade from coastal humidity, algae, and monsoon rain while transforming its street appeal. Our society painting division handles pressure washing, structural hairline crack opening & filling, damp-proof exterior primer, waterproofing coat, and 2–3 coats of Asian Paints Apex Ultima / WeatherCoat.",
    startingPrice: 24,
    unit: "per sq ft",
    durationEstimate: "15 - 45 working days",
    rating: 4.93,
    reviewsCount: 36,
    whatsIncluded: [
      "Full safety-certified bamboo/steel scaffolding with green debris netting",
      "High-pressure water jetting to strip moss, fungus, and chalking old paint",
      "Opening and filling exterior cracks with elastomeric crack-seal putty",
      "1 coat Damp Proof exterior primer + 2 coats Apex Ultima weatherproof paint",
      "Window sill sealing, parapet top waterproofing & balcony railing enamel paint",
    ],
    processSteps: [
      { step: 1, title: "Facade Washing", description: "High-pressure jet cleaning and anti-fungal treatment across all wings." },
      { step: 2, title: "Crack & Plaster Repair", description: "Sealing hairline fissures and repairing loose external plaster." },
      { step: 3, title: "Waterproof Primer", description: "Applying elastomeric exterior primer for strong alkali resistance." },
      { step: 4, title: "Double Finish Coat", description: "Even roller application of UV-resistant weather-shield exterior paint." },
    ],
    faqs: [
      { question: "Are workers insured and equipped with safety harnesses?", answer: "Yes, all painters working on external scaffolding wear full-body safety harnesses, helmets, and follow strict society safety norms." },
      { question: "Can you match our society's existing two-tone color scheme?", answer: "Yes, we provide computer-matched color previews on a sample wall patch before full building execution." },
    ],
    coverImage: "/images/services/society-building-repair.jpg",
    galleryImages: [
      { url: "/images/services/society-building-repair.jpg", alt: "Residential society building external painting and structural restoration in Mumbai" },
      { url: "/images/services/terrace-waterproofing.jpg", alt: "Parapet and terrace waterproof coating paired with building painting" },
      { url: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80", alt: "Professional paint application with clean surface preparation" },
    ],
    tags: ["External Painting", "Building Painting", "Society Painting", "Apex Ultima", "All Painting Work"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon", "Dahisar"],
  },
  {
    id: "structural-grouting-polymer-epoxy",
    slug: "polymer-jacketing-epoxy-and-micro-grouting",
    category: "Waterproofing & Painting",
    title: "Polymer Treatment, Jacketing, Epoxy & Micro Grouting",
    shortDescription:
      "Specialized injection grouting (Epoxy, PU, Cement Micro Grout) and RCC structural strengthening for beams, columns & basements.",
    longDescription:
      "Stop structural deterioration and active water gushing through RCC slabs, columns, overhead tanks, and retaining walls. Our specialized rehabilitation team uses high-pressure mechanical packers to inject low-viscosity Epoxy resin, hydrophobic Polyurethane foam, or non-shrink Polymer Micro Grout deep into structural voids.",
    startingPrice: null,
    unit: "Price on request",
    durationEstimate: "3 - 10 working days",
    rating: 4.95,
    reviewsCount: 24,
    whatsIncluded: [
      "Drilling staggered injection ports and fixing brass/steel non-return nozzles",
      "High-pressure Epoxy Injection Grouting for structural RCC crack bonding",
      "Polymer Treatment & Micro Grouting for honeycombed concrete & slab joints",
      "RCC Column & Beam Jacketing with rust passivator & micro-concrete",
      "Post-injection nozzle sealing with rapid-setting waterproof mortar",
    ],
    processSteps: [
      { step: 1, title: "Crack Drilling", description: "Drilling angled ports intersecting deep internal concrete voids." },
      { step: 2, title: "Nozzle Packing", description: "Fixing mechanical grouting packers and sealing surface fissures." },
      { step: 3, title: "Pressure Injection", description: "Pumping epoxy or polymer micro grout until refusal pressure." },
      { step: 4, title: "Curing & Plastering", description: "Removing packers and restoring smooth waterproof plaster." },
    ],
    faqs: [
      { question: "When is Epoxy Grouting required vs Cement Micro Grouting?", answer: "Epoxy injection restores structural tensile strength in cracked RCC beams/columns, while cementitious micro grouting fills honeycomb voids and stops slab water seepage." },
      { question: "Can this fix overhead society water tank leakages?", answer: "Yes, combined with food-grade crystalline/epoxy tank coatings, it permanently stops tank seepage." },
    ],
    coverImage: "/images/services/seepage-drainage-repair.jpg",
    galleryImages: [
      { url: "/images/services/seepage-drainage-repair.jpg", alt: "Site engineer inspecting RCC structural cracks and moisture seepage" },
      { url: "/images/services/terrace-waterproofing.jpg", alt: "Polymer waterproofing and grouting treatment on concrete slab" },
      { url: "/images/services/society-building-repair.jpg", alt: "External structural repair and column jacketing on society building" },
    ],
    tags: ["Epoxy Grouting", "Micro Grouting", "Jacketing", "Polymer Treatment", "Structure Repairs"],
    serviceAreas: ["Kandivali East", "Borivali", "Malad", "Goregaon", "Andheri"],
  },

  // ==========================================
  // 1. INTERIOR WORK (3 items)
  // ==========================================
  {
    id: "interior-turnkey-flat",
    slug: "turnkey-home-interior-renovation",
    category: "Interior Work",
    title: "Complete Turnkey Home Interior Renovation",
    shortDescription:
      "End-to-end luxury & contemporary interior makeover for 1BHK, 2BHK & 3BHK flats in Kandivali and Western Suburbs.",
    longDescription:
      "Transform your apartment into an elegant, highly functional living haven with our complete turnkey interior contracting services. Vyanktesh Construction coordinates civil modifications, electrical replanning, false ceilings, full cabinetry, premium wall treatments, and lighting fixtures. Supported by our association with Samarth Erector And Developer, every project follows strict Mumbai building safety codes, zero noise nuisance schedules, and punctual delivery timelines.",
    startingPrice: 1150,
    unit: "per sq ft",
    durationEstimate: "35 - 55 working days",
    rating: 4.95,
    reviewsCount: 48,
    featured: true,
    whatsIncluded: [
      "Dedicated site supervisor and 3D design consultation",
      "Civil alterations, electrical rewiring & concealed LED channel lighting",
      "Designer false ceiling with Saint-Gobain Gyproc plasterboards",
      "Custom laminate or veneer wardrobes & TV unit fabrication",
      "Complete Asian Paints Royale Luxury Emulsion wall painting with primer & putty",
      "Post-work deep cleaning and 1-year workmanship warranty",
    ],
    processSteps: [
      { step: 1, title: "On-Site Measurement", description: "Detailed laser measurement and architectural assessment at your flat." },
      { step: 2, title: "3D Visuals & Quotation", description: "Transparent BOQ itemization with material specifications." },
      { step: 3, title: "Precision Execution", description: "Disciplined civil, carpentry, and electrical work with weekly progress photos." },
      { step: 4, title: "Deep Clean & Handover", description: "Thorough snag inspection, sanitization, and formal key handover." },
    ],
    faqs: [
      { question: "Do you handle society permissions in Kandivali?", answer: "Yes, we prepare society intimation letters, contractor work bonds, and adhere to housing society timings (10 AM to 6 PM)." },
      { question: "Can we customize materials according to our budget?", answer: "Absolutely. We offer customized packages ranging from durable commercial ply (Century/Greenply) to marine grade BWR/BWP plywood." },
    ],
    coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80", alt: "Modern living room turnkey interior with warm lighting in Mumbai flat" },
      { url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80", alt: "Complete furnished hall with dropped ceiling and wooden paneling" },
      { url: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80", alt: "Modern living room layout with contemporary TV console" },
      { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80", alt: "Scandinavian minimalist bedroom with sliding wardrobe and wooden floor" },
      { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80", alt: "Dining space featuring suspended false ceiling and ambient cove lights" },
    ],
    tags: ["Turnkey", "Residential", "2BHK/3BHK", "Luxury", "Kandivali East"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon"],
  },
  {
    id: "interior-false-ceiling",
    slug: "designer-gypsum-false-ceiling-work",
    category: "Interior Work",
    title: "Designer Gypsum & POP False Ceiling",
    shortDescription:
      "Cove lighting, acoustic insulation, and modern geometric drop ceilings using genuine Saint-Gobain Gyproc channels.",
    longDescription:
      "Enhance room ambience and conceal wiring and AC copper piping with our custom gypsum and POP false ceiling work. From minimal perimeter cove profiles to multi-tiered floating ceilings with magnetic track lights, our master craftsmen deliver crisp 90-degree edges, crack-resistant joints, and smooth leveling.",
    startingPrice: 110,
    unit: "per sq ft",
    durationEstimate: "4 - 8 working days",
    rating: 4.88,
    reviewsCount: 32,
    whatsIncluded: [
      "Genuine Saint-Gobain 12.5mm Gyproc sheets and rust-proof GI framing",
      "Laser leveled grid installation with heavy duty perimeter channels",
      "Fiber tape jointing with gypsum bond coat to prevent hairline cracks",
      "Precision cut-outs for COB spotlights, magnetic tracks, and AC vents",
      "Base primer coat application ready for final paint",
    ],
    processSteps: [
      { step: 1, title: "Laser Leveling", description: "Marking datum lines across rooms for flawless horizontal alignment." },
      { step: 2, title: "GI Grid Fastening", description: "Bolting sturdy galvanized steel suspenders to the RCC slab." },
      { step: 3, title: "Board Fixing & Taping", description: "Screwing gypsum boards and applying crack-stop jointing compound." },
      { step: 4, title: "Cutouts & Sanding", description: "Cutting spotlight fixtures and buffing surfaces smooth." },
    ],
    faqs: [
      { question: "How much ceiling height will be lost?", answer: "A typical perimeter cove ceiling drops only 4 to 5 inches, maintaining maximum headroom in Mumbai apartments." },
      { question: "Is the false ceiling moisture resistant?", answer: "For bathrooms and kitchen ceilings, we strictly utilize green moisture-resistant (MR) gypsum boards." },
    ],
    coverImage: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80", alt: "Illuminated warm LED cove false ceiling in Mumbai hall" },
      { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80", alt: "Modern dining room suspended ceiling with recessed spotlights" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", alt: "Linear profile architectural ceiling channel lighting" },
      { url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80", alt: "Clean plasterboard false ceiling installation with spotlight cutouts" },
    ],
    tags: ["False Ceiling", "Gypsum", "POP", "Cove Lighting", "Living Room"],
    serviceAreas: ["Kandivali East", "Borivali", "Malad", "Andheri", "Dahisar"],
  },
  {
    id: "interior-luxury-painting",
    slug: "asian-paints-royale-luxury-wall-painting",
    category: "Interior Work",
    title: "Internal Painting, Asian Paints Royale & Texture Finishes",
    shortDescription:
      "Dust-free mechanized wall sanding, waterproof primer, 2 coats acrylic putty, and Asian Paints Royale luxury emulsion.",
    longDescription:
      "Revitalize your walls with rich, stain-resistant, low-VOC finishes. We use mechanized vacuum sanders to maintain dust-free homes, apply damp-proof base primers, and finish with Asian Paints Royale, Velvet, or metallic Italian stencils on accent feature walls.",
    startingPrice: 28,
    unit: "per sq ft",
    durationEstimate: "5 - 10 working days",
    rating: 4.92,
    reviewsCount: 41,
    whatsIncluded: [
      "Floor and furniture masking with heavy-duty polythene sheets",
      "Thorough scraping of flaking old paint and damp treatment",
      "Two coats of Birla White wall care putty for mirror-flat smoothness",
      "Machine sanding with integrated HEPA dust extractors",
      "Two to three coats of authentic Asian Paints Royale Luxury Emulsion",
      "Feature accent wall texture (optional stencil or metallic luster)",
    ],
    processSteps: [
      { step: 1, title: "Surface Inspection", description: "Moisture meter testing to detect seepage before painting." },
      { step: 2, title: "Masking Protection", description: "Covering flooring, switchboards, and wooden fixtures completely." },
      { step: 3, title: "Putty & Sanding", description: "Two-coat leveling and dustless vacuum sanding." },
      { step: 4, title: "Double Coat Roll-out", description: "Applying rich, even coats with zero roller overlap marks." },
    ],
    faqs: [
      { question: "Is the paint washable?", answer: "Yes, Asian Paints Royale Emulsion is Teflon-coated and easily wiped with a damp sponge." },
      { question: "Do you supply the paint directly from authorized dealers?", answer: "Yes, we procure genuine sealed batches with batch codes directly from authorized dealers in Kandivali." },
    ],
    coverImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80", alt: "Professional painter rolling emulsion paint with masked edges" },
      { url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1200&q=80", alt: "Wall putty application and dustless machine sanding" },
      { url: "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?auto=format&fit=crop&w=1200&q=80", alt: "Pristine painted living room walls with smooth satin finish" },
      { url: "https://images.unsplash.com/photo-1589834390005-5d4fb9bf3d32?auto=format&fit=crop&w=1200&q=80", alt: "Velvet matte designer accent wall in modern flat" },
    ],
    tags: ["Painting", "Asian Paints", "Royale", "Waterproofing", "Texture"],
    serviceAreas: ["Kandivali East", "Thakur Village", "Borivali", "Malad", "Goregaon"],
  },

  // ==========================================
  // 2. FABRICATION WORK (3 items)
  // ==========================================
  {
    id: "fab-safety-grills",
    slug: "ms-and-ss-window-safety-grills",
    category: "Fabrication Work",
    title: "Heavy-Duty Window & Balcony Safety Grills",
    shortDescription:
      "Anti-rust epoxy coated MS box grills and SS 304 architectural window railings customized for high-rise towers.",
    longDescription:
      "Safety meets modern architectural symmetry with our heavy-duty window safety grills and balcony railings. Manufactured using prime Jindal or Tata steel sections, each unit is precision-welded with TIG/MIG equipment, treated with red oxide zinc chromate primer, and finished with weather-shield enamel or electrostatic powder coating to withstand Mumbai's heavy monsoons.",
    startingPrice: 280,
    unit: "per sq ft",
    durationEstimate: "5 - 9 working days",
    rating: 4.91,
    reviewsCount: 39,
    featured: true,
    whatsIncluded: [
      "On-site laser measurements for all window sill openings",
      "Prime Jindal/Tata MS square bars (10mm/12mm) or SS 304 grade tubes",
      "Dual-side weld grinding for smooth touch and zero sharp burrs",
      "Industrial anti-rust primer and high-gloss weather-resistant enamel paint",
      "Heavy duty expansion anchor bolt mounting directly into RCC lintels",
      "Pot hanger brackets and AC condenser service flap inclusion",
    ],
    processSteps: [
      { step: 1, title: "Window Profiling", description: "Measuring sill depths and checking high-rise society guidelines." },
      { step: 2, title: "Workshop Fabrication", description: "Precision cutting, framing, and CO2 welding in our Kandivali facility." },
      { step: 3, title: "Anti-Corrosion Coating", description: "Sand cleaning, zinc phosphate primer, and two finish coats." },
      { step: 4, title: "RCC Anchoring", description: "Bolting safely with high-tensile anchor fasteners." },
    ],
    faqs: [
      { question: "Do you comply with Mumbai high-rise society safety rules?", answer: "Yes, our designs adhere strictly to standard balcony safety heights (min 4 feet) and fire escape guidelines." },
      { question: "What is the warranty against rust?", answer: "We offer up to 3 years rust resistance warranty on our powder-coated and SS 304 series." },
    ],
    coverImage: "/images/services/window-safety-grills.jpg",
    galleryImages: [
      { url: "/images/services/window-safety-grills.jpg", alt: "High-rise apartment window and balcony fitted with MS box safety grills and SS 304 railing" },
      { url: "https://images.unsplash.com/photo-1648815546030-6a5792d4fa38?auto=format&fit=crop&w=1200&q=80", alt: "Fabrication craftsman welding heavy duty metal safety box grill" },
      { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80", alt: "Precision metal workshop cutting and anti-rust frame fabrication" },
      { url: "/images/services/terrace-polycarbonate-shed.jpg", alt: "Powder-coated architectural railing and structural balcony enclosure" },
    ],
    tags: ["Safety Grills", "MS Fabrication", "SS 304", "Balcony Railing", "Monsoon Proof"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon", "Dahisar"],
  },
  {
    id: "fab-terrace-shed",
    slug: "polycarbonate-and-corrugated-terrace-roofing-shed",
    category: "Fabrication Work",
    title: "Terrace & Balcony Polycarbonate Roofing Sheds",
    shortDescription:
      "Waterproof terrace canopies, tensile sheds, and multiwall polycarbonate awnings for monsoon protection.",
    longDescription:
      "Shield your open terrace, car porch, or penthouse sit-out from Mumbai's torrential downpours and blazing summer heat. Built on robust ISMB/SHS structural steel columns, our canopy roofs utilize UV-protected multiwall polycarbonate sheets, Tata Bluescope color-coated zinc-aluminum sheets, or sleek toughened glass awnings with integrated gutter channels.",
    startingPrice: 340,
    unit: "per sq ft",
    durationEstimate: "7 - 14 working days",
    rating: 4.87,
    reviewsCount: 27,
    whatsIncluded: [
      "Engineered structural hollow section (SHS/RHS) framework",
      "Bayer/Sabic UV-coated polycarbonate or Tata Bluescope zinc-aluminum sheets",
      "Continuous silicone weatherproof sealant at all wall joints",
      "PVC/Galvanized rainwater gutter downspout installation",
      "Heavy duty base-plate civil grout grouting into building terrace beams",
    ],
    processSteps: [
      { step: 1, title: "Terrace Survey", description: "Evaluating slope drainage and wind load requirements." },
      { step: 2, title: "Framework Erection", description: "Welding and erecting heavy load steel trusses." },
      { step: 3, title: "Sheet Laying", description: "Fastening UV sheets with EPDM rubber-gasket self-drilling screws." },
      { step: 4, title: "Waterproofing Audit", description: "Water hose spray test to guarantee 100% leak-proof performance." },
    ],
    faqs: [
      { question: "Will it withstand heavy monsoon wind gusts?", answer: "Yes, our structures are designed with heavy gauge anchor plates and cross-bracing to endure Mumbai coastal monsoon gusts." },
      { question: "Is the polycarbonate sheet heat-insulating?", answer: "Yes, multiwall polycarbonate sheets reflect up to 75% solar heat while allowing natural daylight." },
    ],
    coverImage: "/images/services/terrace-polycarbonate-shed.jpg",
    galleryImages: [
      { url: "/images/services/terrace-polycarbonate-shed.jpg", alt: "Mumbai apartment terrace fitted with powder-coated steel frame and translucent polycarbonate roofing shed" },
      { url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80", alt: "Completed outdoor terrace canopy providing rain and sun shelter" },
      { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80", alt: "Erecting heavy duty structural steel frame for outdoor terrace shed" },
      { url: "/images/services/window-safety-grills.jpg", alt: "Balcony railing and weatherproof exterior structural steelwork" },
    ],
    tags: ["Terrace Shed", "Polycarbonate", "Tata Bluescope", "Roofing", "Monsoon Shield"],
    serviceAreas: ["Kandivali East", "Borivali East", "Malad West", "Thakur Complex", "Charkop"],
  },
  {
    id: "fab-designer-gates",
    slug: "laser-cut-designer-safety-gates-and-doors",
    category: "Fabrication Work",
    title: "Laser-Cut CNC Designer Main Doors & Safety Gates",
    shortDescription:
      "Bespoke CNC laser-cut decorative safety door grills, motorized sliding gates, and heavy security entrance doors.",
    longDescription:
      "Create an imposing, sophisticated first impression with our CNC laser-cut safety entrance doors. We combine high-density mild steel sheets with wood grain accents, Euro-profile multi-point mortise locks, brass ornamental handles, and concealed hinges for flawless aesthetic appeal and impenetrable home security.",
    startingPrice: null,
    unit: "Price on request",
    durationEstimate: "10 - 18 working days",
    rating: 4.96,
    reviewsCount: 22,
    whatsIncluded: [
      "3D CAD design catalogue with custom geometric, floral, or calligraphy motifs",
      "High precision CNC fiber laser cutting on 2.5mm/3mm MS plates",
      "Heavy perimeter box section frame with anti-sag ball-bearing hinges",
      "Godrej / Yale ultra-strength multi-bolt locking mechanism compatibility",
      "Automotive grade PU spray finish or antique metallic powder coating",
    ],
    processSteps: [
      { step: 1, title: "Design Selection", description: "Choose from 100+ bespoke CNC patterns or supply your custom sketch." },
      { step: 2, title: "Laser Cutting", description: "High-accuracy cutting at our specialized fabrication plant." },
      { step: 3, title: "Finishing & Buffing", description: "De-slagging, primer dipping, and double PU lacquer coat." },
      { step: 4, title: "Jamb Fitting", description: "Securing into entrance wall with steel chemical anchors." },
    ],
    faqs: [
      { question: "Can we install digital smart locks on these doors?", answer: "Yes, we customize lock mortise cutouts for Yale, Samsung, and Godrej digital biometric locks." },
      { question: "Is the price fixed or per design?", answer: "Due to variations in sheet thickness, CNC cut complexity, and lock fittings, we provide a customized transparent quote upon design selection." },
    ],
    coverImage: "/images/services/cnc-designer-gate.jpg",
    galleryImages: [
      { url: "/images/services/cnc-designer-gate.jpg", alt: "Modern luxury Indian flat entrance with CNC laser-cut geometric steel safety door" },
      { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80", alt: "Architectural entrance doorway with natural wood and metal framing" },
      { url: "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=1200&q=80", alt: "CNC laser cut decorative metal panel and security gate" },
      { url: "https://images.unsplash.com/photo-1648815546030-6a5792d4fa38?auto=format&fit=crop&w=1200&q=80", alt: "Heavy duty frame welding and security lock mortise fabrication" },
    ],
    tags: ["CNC Laser", "Safety Door", "Main Gate", "Security", "Bespoke Design"],
    serviceAreas: ["Kandivali East", "Borivali", "Malad", "Andheri", "Bandra"],
  },

  // ==========================================
  // 3. MODULAR KITCHEN (3 items)
  // ==========================================
  {
    id: "kitchen-acrylic-modular",
    slug: "high-gloss-acrylic-modular-kitchen",
    category: "Modular Kitchen",
    title: "High-Gloss Acrylic Modular Kitchen Setup",
    shortDescription:
      "Sleek European high-gloss acrylic shutters, marine-grade boiling waterproof (BWP) ply carcass, and Hafele soft-close fittings.",
    longDescription:
      "Crafted specifically for the demands of Indian cooking, our High-Gloss Acrylic Modular Kitchens combine dazzling aesthetics with bulletproof durability. Built with 100% calibrated BWP Marine Plywood (IS 710 certified), every cabinet is shielded against turmeric stains, oil fumes, and water seepage. Featuring soft-close tandem boxes, corner carousels, and tall pantry pullouts from Hafele and Blum.",
    startingPrice: 1750,
    unit: "per sq ft",
    durationEstimate: "20 - 30 working days",
    rating: 4.97,
    reviewsCount: 54,
    featured: true,
    whatsIncluded: [
      "100% IS 710 calibrated BWP marine ply with 1mm inner white liner laminate",
      "Seamless edge-banded 2mm thick non-yellowing German acrylic shutters",
      "Hafele / Blum soft-close drawer runners (rated for 45 kg load)",
      "Dedicated spice pullout, cutleries organizer, and corner magic carousel",
      "Waterproof sink cabinet with SS bottom drip tray",
      "Quartz or granite countertop cutting and hob cutout preparation",
      "10-year warranty on marine carcass & lifetime hardware warranty",
    ],
    processSteps: [
      { step: 1, title: "Culinary Ergonomics Audit", description: "Mapping work triangle: hob, sink, and refrigerator zones." },
      { step: 2, title: "3D Modular Renderings", description: "Full 3D visualization with custom color palettes and lighting." },
      { step: 3, title: "Factory Machine Cutting", description: "Precision CNC sizing and zero-glue-line edge banding." },
      { step: 4, title: "On-Site Assembly", description: "Laser-aligned levelling and hardware tension calibration." },
    ],
    faqs: [
      { question: "Will the acrylic peel or scratch over time?", answer: "No, we use 2mm pure UV-cured acrylic sheets with anti-scratch coating and seamless PUR edge banding." },
      { question: "Is it safe against cockroach infestation?", answer: "Yes, our modular carcasses use concealed PVC leg skirts with rodent-proof rubber seals." },
    ],
    coverImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80", alt: "Glossy white and grey modular kitchen layout with built-in hob and chimney" },
      { url: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80", alt: "Modern kitchen quartz countertop with soft-close tandem storage drawers" },
      { url: "https://images.unsplash.com/photo-1565183928294-7063f23ce0f8?auto=format&fit=crop&w=1200&q=80", alt: "L-shaped acrylic modular kitchen with under-cabinet warm LED lighting" },
      { url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80", alt: "Contemporary modular kitchen layout with pantry pullouts" },
    ],
    tags: ["Modular Kitchen", "Acrylic", "Hafele", "BWP Marine Ply", "Luxury Kitchen"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon"],
  },
  {
    id: "kitchen-laminate-parallel",
    slug: "durable-parallel-laminate-modular-kitchen",
    category: "Modular Kitchen",
    title: "Parallel & L-Shape Matte Laminate Kitchen",
    shortDescription:
      "Budget-friendly, ultra-durable matte and textured laminate modular layouts tailored for compact Mumbai apartment spaces.",
    longDescription:
      "Optimize every inch of your kitchen floor plan with our parallel or L-shaped matte laminate modular configurations. Engineered with boiling water resistant (BWR) plywood and anti-fingerprint laminates from Merino or Greenlam, this setup withstands rough daily usage while keeping project investments pragmatic and economical.",
    startingPrice: 1250,
    unit: "per sq ft",
    durationEstimate: "15 - 22 working days",
    rating: 4.89,
    reviewsCount: 37,
    whatsIncluded: [
      "Calibrated BWR plywood with anti-termite chemical dipping",
      "0.8mm to 1mm Merino / Greenlam scratch-resistant matte laminate finish",
      "Hettich or Ebco soft-close telescopic slides and auto-hinges",
      "Gola profile handle-less aluminum channels or sleek edge-pull handles",
      "Dedicated cylinder trolley enclosure and detergent rack",
    ],
    processSteps: [
      { step: 1, title: "Space Layout Plan", description: "Maximizing storage for compact 1BHK / 2BHK Mumbai kitchen footprints." },
      { step: 2, title: "Laminate Selection", description: "Browsing 200+ textures: woodgrain, stone, solid pastel tones." },
      { step: 3, title: "Precision Modular Joinery", description: "Pre-drilled knockdown hardware assembling for zero wobble." },
      { step: 4, title: "Fixture Fitting", description: "Connecting chimney ducting, sink basket, and bottle pullouts." },
    ],
    faqs: [
      { question: "Is this suitable for compact 1BHK flats in Kandivali?", answer: "Yes, our parallel counter and tall overhead designs double usable counter surface and overhead storage." },
      { question: "Can we replace an existing old civil kitchen platform?", answer: "Yes, we handle complete demolition of old kadappa/granite slabs and civil debris removal." },
    ],
    coverImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80", alt: "Clean parallel kitchen with durable woodgrain laminate finish" },
      { url: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80", alt: "Compact Mumbai apartment kitchen with overhead storage and SS sink" },
      { url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80", alt: "L-shaped matte laminate kitchen counter and granite slab" },
      { url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80", alt: "Matte finish scratch-resistant kitchen cabinetry in Mumbai apartment" },
    ],
    tags: ["Modular Kitchen", "Matte Laminate", "Parallel Kitchen", "Cost Effective"],
    serviceAreas: ["Kandivali East", "Thakur Village", "Borivali East", "Malad East"],
  },
  {
    id: "kitchen-granite-countertop",
    slug: "kitchen-platform-granite-and-quartz-countertop-fitting",
    category: "Modular Kitchen",
    title: "Granite, Quartz & Nano-White Countertop Work",
    shortDescription:
      "Precision molding, under-mount sink cutting, double-bullnose edge polish, and heavy Kadappa base support.",
    longDescription:
      "A kitchen platform must handle heavy grinding mixers, sizzling pressure cookers, and daily water exposure. Our stonemasons deliver rock-solid Kadappa stone substructures overlaid with premium Black Galaxy granite, Silestone Quartz, or stain-proof Nano-White surfaces, finished with flawless water-stopper front molding.",
    startingPrice: 320,
    unit: "per running ft",
    durationEstimate: "3 - 6 working days",
    rating: 4.93,
    reviewsCount: 29,
    whatsIncluded: [
      "Heavy 25mm to 35mm base Kadappa stone framework with vertical support legs",
      "Premium granite or quartz slab selection from verified stone yards",
      "Full bullnose or chamfer edge polishing with diamond abrasive pads",
      "Factory-finish sink cutout and gas hob counter sink rebate",
      "Epoxy chemical jointing for 100% waterproof backsplash seals",
    ],
    processSteps: [
      { step: 1, title: "Slab Templating", description: "Wood strip templating to capture out-of-square apartment walls." },
      { step: 2, title: "Kadappa Substructure", description: "Civil masonry anchoring for heavy load distribution." },
      { step: 3, title: "Wet Stone Cutting", description: "Dust-controlled wet blade slicing for zero chipping." },
      { step: 4, title: "Diamond Polishing", description: "Multi-stage buffing for a mirror gloss reflection." },
    ],
    faqs: [
      { question: "What is better: Granite or Quartz for Mumbai cooking?", answer: "Granite offers unbeatable heat tolerance for hot pans, while Quartz offers brighter contemporary colors and non-porous stain resistance." },
      { question: "Does the pricing include the stone material?", answer: "We provide both labor-only fabrication as well as complete supply-and-fix contracts." },
    ],
    coverImage: "/images/services/kitchen-countertop.jpg",
    galleryImages: [
      { url: "/images/services/kitchen-countertop.jpg", alt: "Modern Indian kitchen quartz and granite platform with undermount sink and glass hob" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", alt: "Polished stone kitchen island with chamfered edge polish" },
      { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80", alt: "Seamless stone backsplash and gas hob counter installation" },
    ],
    tags: ["Countertop", "Granite", "Quartz", "Kadappa Base", "Kitchen Platform"],
    serviceAreas: ["Kandivali East", "Borivali", "Malad", "Andheri", "Goregaon"],
  },

  // ==========================================
  // 4. CARPENTER WORK (3 items)
  // ==========================================
  {
    id: "carpenter-hydraulic-wardrobe",
    slug: "custom-sliding-and-hydraulic-wardrobes",
    category: "Carpenter Work",
    title: "Custom Sliding & Floor-to-Ceiling Wardrobes",
    shortDescription:
      "Bespoke floor-to-ceiling wardrobes with sliding track mechanisms, inner dresser mirrors, and concealed sensor lighting.",
    longDescription:
      "Maximize bedroom vertical space with custom wardrobes crafted right on site or modularly assembled. Built using commercial BWR plywood (Century/Greenply) with internal shelves configured to your exact wardrobe inventory: saree trays, tie racks, digital lock lockers, hydraulic hangers, and soft-closing aluminum sliding tracks.",
    startingPrice: 1350,
    unit: "per sq ft",
    durationEstimate: "12 - 20 working days",
    rating: 4.94,
    reviewsCount: 46,
    featured: true,
    whatsIncluded: [
      "18mm calibrated BWR plywood structure with 1mm laminate / veneer finish",
      "Heavy load bottom rolling aluminum sliding door tracks with anti-jump rollers",
      "Integrated concealed jewelry organizer, locker box, and long coat hanging rods",
      "Pneumatic soft close hinges with 50,000 cycle certification",
      "Automatic battery or wired sensor LED profile lights inside every bay",
    ],
    processSteps: [
      { step: 1, title: "Storage Needs Analysis", description: "Mapping hanging vs folded storage ratios for husband and wife bays." },
      { step: 2, title: "Framework Assembly", description: "Plumbing carcass square and level against bedroom walls." },
      { step: 3, title: "Laminate Pressing", description: "Cold-press clamping for seamless, bubble-free laminate adhesion." },
      { step: 4, title: "Door Alignment", description: "Zero-gap shutter tuning and dust-seal brush strip attachment." },
    ],
    faqs: [
      { question: "Can we choose sliding doors instead of hinged swing doors?", answer: "Yes, sliding doors are ideal for modern Mumbai flats where bed-to-wardrobe clearance is limited." },
      { question: "Is the plywood termite-proof?", answer: "We strictly use borer and termite proof plywood backed by manufacturer warranty certificates." },
    ],
    coverImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80", alt: "Floor-to-ceiling bedroom sliding wardrobe with natural woodgrain laminate finish" },
      { url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80", alt: "Master bedroom wardrobe with soft-close sliding tracks and internal shelves" },
      { url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80", alt: "Custom veneer paneling and wardrobe carcass in Kandivali flat" },
      { url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", alt: "Master carpenter assembling precision ply joinery and wardrobe frame" },
    ],
    tags: ["Wardrobes", "Sliding Doors", "Carpentry", "Storage", "Bespoke Furniture"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon"],
  },
  {
    id: "carpenter-hydraulic-bed",
    slug: "king-size-hydraulic-storage-beds",
    category: "Carpenter Work",
    title: "King & Queen Size Hydraulic Storage Beds",
    shortDescription:
      "Solid wooden & plywood double beds with dual gas lift hydraulic pumps, padded headboards, and heavy base frames.",
    longDescription:
      "Sleep in luxury and store heavy winter quilts and travel suitcases effortlessly. Our hydraulic beds are fabricated with solid teakwood inner supports, heavy 18mm BWR base ply, and high-pressure gas spring mechanisms that effortlessly lift heavy memory foam mattresses with one gentle pull.",
    startingPrice: 28000,
    unit: "per job",
    durationEstimate: "7 - 12 working days",
    rating: 4.9,
    reviewsCount: 31,
    whatsIncluded: [
      "Rigid 19mm ply construction with cross-ribbed internal weight distribution",
      "Heavy duty Ebco/Ozone German certified hydraulic gas pumps (up to 120kg lift)",
      "High-density foam upholstered designer headboard (velvet, leatherette, or fabric)",
      "Smooth internal laminate lining for splinter-free, clean bed storage",
      "Teakwood edge beading and seamless corner rounding",
    ],
    processSteps: [
      { step: 1, title: "Mattress Dimensioning", description: "Custom sizing to exact mattress thickness (6 to 10 inches)." },
      { step: 2, title: "Internal Skeleton Build", description: "Heavy load ribbing to eliminate squeaks and sagging." },
      { step: 3, title: "Hydraulic Pump Calibration", description: "Balancing piston pressure for smooth fingertip opening." },
      { step: 4, title: "Headboard Upholstery", description: "Cushioning and tufting in your preferred designer fabric." },
    ],
    faqs: [
      { question: "Will the bed make creaking noises when turning?", answer: "No, we use tongue-and-groove joinery with polyurethane adhesives and high-tensile bolts to guarantee silent durability." },
      { question: "Can the headboard include electrical phone charging docks?", answer: "Yes, we integrate concealed USB ports and bedside reading lights directly into the headboard frame." },
    ],
    coverImage: "/images/services/hydraulic-storage-bed.jpg",
    galleryImages: [
      { url: "/images/services/hydraulic-storage-bed.jpg", alt: "King size wooden hydraulic storage bed showing internal laminate compartments and gas-lift pistons" },
      { url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80", alt: "Master bedroom king size bed with cushioned headboard and storage frame" },
      { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80", alt: "Bedside paneling with integrated charging provision and drawers" },
      { url: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1200&q=80", alt: "Handcrafted carpentry joinery and splinter-free laminate interior lining" },
    ],
    tags: ["Hydraulic Bed", "Storage Bed", "Bedroom Furniture", "Teakwood", "King Size"],
    serviceAreas: ["Kandivali East", "Borivali", "Malad", "Andheri", "Dahisar"],
  },
  {
    id: "carpenter-tv-unit-doors",
    slug: "designer-tv-wall-units-and-flush-door-fitting",
    category: "Carpenter Work",
    title: "Floating TV Entertainment Units & Door Installations",
    shortDescription:
      "Wall-mounted console units with fluted wooden louvers, concealed wire ducts, and waterproof flush door fitting.",
    longDescription:
      "Upgrade your living room entertainment zone with floating media consoles, acoustic wooden slats, charcoal louvers, and indirect LED backlight troughs. We also provide complete door jamb replacement, solid wood frame fitting, and acoustic flush doors with heavy-duty mortise locks.",
    startingPrice: 650,
    unit: "per sq ft",
    durationEstimate: "4 - 8 working days",
    rating: 4.88,
    reviewsCount: 26,
    whatsIncluded: [
      "Heavy load wall-mounting brackets with vibration dampeners",
      "Concealed PVC conduit chases for HDMI, power, and optical soundbar cables",
      "Fluted charcoal panels or natural veneer cladding with PU polish",
      "Tinted glass or push-to-open drawer console fronts",
      "Flush door hanging with high-grade SS ball-bearing hinges",
    ],
    processSteps: [
      { step: 1, title: "TV Sightline Marking", description: "Calculating optimal eye-level viewing height for 55 to 85 inch TVs." },
      { step: 2, title: "Wall Channeling", description: "Cutting neat concealed raceways so no cables hang visible." },
      { step: 3, title: "Louver Cladding", description: "Mounting acoustic wooden slats with precision gap spacing." },
      { step: 4, title: "Console Mounting", description: "Securing floating drawers and testing push-open mechanisms." },
    ],
    faqs: [
      { question: "Can you mount an 85-inch television on the panel?", answer: "Yes, our reinforced internal ply framing safely supports televisions up to 100 kg." },
      { question: "Do you supply the flush doors as well?", answer: "Yes, we supply solid core flush doors (Greenply/Century) with moisture-proof chemical treatments." },
    ],
    coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80", alt: "Living room floating TV console with fluted wooden louvers and backlight" },
      { url: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80", alt: "Feature wall TV unit with concealed wire channels in Mumbai flat" },
      { url: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80", alt: "Solid wooden door frame fitting and mortise lock rebate installation" },
      { url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80", alt: "Modern flush door with premium laminate and ball-bearing hinges" },
    ],
    tags: ["TV Unit", "Floating Console", "Fluted Panels", "Flush Doors", "Living Room"],
    serviceAreas: ["Kandivali East", "Thakur Complex", "Borivali East", "Malad East"],
  },

  // ==========================================
  // 5. TILES WORK (3 items)
  // ==========================================
  {
    id: "tiles-vitrified-flooring",
    slug: "large-format-vitrified-tile-flooring",
    category: "Tiles Work",
    title: "Large Format Vitrified Tile Flooring (4x2 & 6x4)",
    shortDescription:
      "Vibration-free laser leveling, 2mm spacer joints with epoxy grout, and large format slab laying using polymer-modified adhesive.",
    longDescription:
      "Experience grand, seamless hotel-like floors in your apartment. We specialize in laying large-format glazed vitrified tiles (GVT/PGVT) in 4ft x 2ft, 6ft x 4ft, and full-body porcelain slabs. Abandoning hollow cement-sand mixes, our certified masons use high-strength polymer-modified tile adhesives (Laticrete/Roff) and heavy suction vibration mallets to ensure 100% hollow-free adhesion.",
    startingPrice: 55,
    unit: "per sq ft",
    durationEstimate: "6 - 12 working days",
    rating: 4.95,
    reviewsCount: 51,
    featured: true,
    whatsIncluded: [
      "Floor screed leveling and vacuum dust cleaning before laying",
      "Laticrete / Roff C2TE polymer-modified adhesive application with notched trowels",
      "Precision 2mm tile leveling clips to eliminate lippage between adjacent tiles",
      "Heavy duty electric vibration machine to expel trapped air bubbles",
      "Stain-proof epoxy grout filling (Roff / Kerakoll) matching tile shade",
      "Full surface post-installation cleaning and tile protection sheet covering",
    ],
    processSteps: [
      { step: 1, title: "Subfloor Leveling", description: "Laser datum survey to detect subfloor dips and slope alignment." },
      { step: 2, title: "Pattern Dry Run", description: "Laying dry tiles to balance cuts evenly at wall borders." },
      { step: 3, title: "Adhesive Bedding", description: "Dual-buttering method (coating both floor and tile back)." },
      { step: 4, title: "Epoxy Grouting", description: "Filling joints with zero-porosity resin for lifetime stain resistance." },
    ],
    faqs: [
      { question: "Will the tiles sound hollow when walked on?", answer: "No. With our 100% full-bed notched trowel adhesive application and suction vibrators, we guarantee zero hollow sound." },
      { question: "Can you lay new tiles over old existing tiles?", answer: "Yes, using specialized Tile-on-Tile bonding agents, eliminating tedious floor demolition and rubble disposal." },
    ],
    coverImage: "/images/services/vitrified-tile-flooring.jpg",
    galleryImages: [
      { url: "/images/services/vitrified-tile-flooring.jpg", alt: "Large format vitrified tile flooring installation with 2mm leveling clips and polymer adhesive" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", alt: "Polished Italian marble look vitrified porcelain floor tiles" },
      { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", alt: "Laser leveled floor tile reflection with seamless epoxy joints" },
      { url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80", alt: "Finished apartment tiling and modern interior flooring" },
    ],
    tags: ["Tiles Work", "Vitrified Tiles", "GVT/PGVT", "Epoxy Grout", "Flooring"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon"],
  },
  {
    id: "tiles-bathroom-renovation",
    slug: "bathroom-wall-dado-and-anti-skid-flooring",
    category: "Tiles Work",
    title: "Complete Bathroom Tiling & Waterproofing",
    shortDescription:
      "Anti-skid floor tiles, 7-foot wall dados, niche shampoo shelves, and Dr. Fixit 2-coat chemical waterproofing.",
    longDescription:
      "A leaking bathroom can trigger severe dampness in adjacent bedrooms and lower flats. Vyanktesh Construction performs rigorous 2-coat elastomeric waterproofing (Dr. Fixit Fastflex) with corner coving tape before laying anti-skid vitrified floor tiles and full-height wall tiles. Complete with mitred 45-degree corner edges, linear floor drain slots, and shower niche fabrication.",
    startingPrice: 65,
    unit: "per sq ft",
    durationEstimate: "7 - 14 working days",
    rating: 4.93,
    reviewsCount: 38,
    whatsIncluded: [
      "Old tile hacking and floor bed clearing down to original concrete slab",
      "Two coats of Dr. Fixit Fastflex polymer waterproofing with 48-hr ponding test",
      "Laser-guided slope creation leading water straight to drain outlets",
      "45-degree mitred edge cuts on external corners (no ugly plastic trims)",
      "Recessed shampoo niches with LED strip channel provision",
      "Antibacterial water-repellent epoxy grouting",
    ],
    processSteps: [
      { step: 1, title: "Civil Hacking & Coving", description: "Stripping old mortar and sealing perimeter joints with non-shrink mortar." },
      { step: 2, title: "48-Hour Water Ponding Test", description: "Flooding the floor to verify zero drops penetrate underneath." },
      { step: 3, title: "Wall Tile Cladding", description: "Fixing rectified wall tiles with water-resistant polymer adhesive." },
      { step: 4, title: "Gradient Floor Laying", description: "Installing anti-skid tiles with precise slope toward linear drain." },
    ],
    faqs: [
      { question: "How do you guarantee the bathroom won't leak downstairs?", answer: "We conduct a strict 48-hour water ponding test witnessed by you before laying a single tile." },
      { question: "Are the floor tiles safe for elderly family members?", answer: "Yes, we exclusively recommend R10/R11 certified matte anti-skid tiles for bathroom wet zones." },
    ],
    coverImage: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80", alt: "Modern bathroom tiled wall with shower stall and shampoo niche" },
      { url: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80", alt: "Linear drain and anti-skid bathroom floor tile installation" },
      { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", alt: "Full height bathroom wall tiles with mitred 45-degree external corners" },
      { url: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80", alt: "Under-tile chemical waterproofing membrane and ponding test" },
    ],
    tags: ["Bathroom Tiling", "Waterproofing", "Anti-Skid", "Epoxy Grout", "Dr Fixit"],
    serviceAreas: ["Kandivali East", "Borivali East", "Malad East", "Goregaon East"],
  },
  {
    id: "tiles-italian-marble",
    slug: "italian-marble-laying-and-mirror-diamond-polishing",
    category: "Tiles Work",
    title: "Italian Marble Cladding & Silicate Diamond Polishing",
    shortDescription:
      "White cement slurry laying for Botticino, Statuario & Grey William marble with 7-stage Klindex diamond pad mirror buffing.",
    longDescription:
      "Italian marble demands seasoned stonemasons who understand vein matching and crystallization. We lay genuine Italian marble slabs with pure white cement bedding, treat the stone underside with protective net-resin coatings, and polish the finished surface with imported Italian Klindex diamond pads up to 3000 grit for an unblemished liquid-glass gloss.",
    startingPrice: null,
    unit: "Price on request",
    durationEstimate: "14 - 25 working days",
    rating: 4.98,
    reviewsCount: 19,
    whatsIncluded: [
      "Book-matching vein layout simulation before permanent laying",
      "Polymer mesh reinforcement on stone underside to prevent slab cleavage",
      "Pure white cement mortar bedding with anti-efflorescence additives",
      "Seamless paper-joint cutting with German bridge cutters",
      "7-stage diamond puck honing and polishing using Italian Klindex machines",
      "Penetrating fluoropolymer nano-sealant coat against oil and wine stains",
    ],
    processSteps: [
      { step: 1, title: "Vein Simulation", description: "Laying full slabs on the floor to align natural stone veins." },
      { step: 2, title: "White Cement Bedding", description: "Ensuring zero grey cement tint bleeds through translucent marble." },
      { step: 3, title: "Resin Filling", description: "Treating natural micro-pinholes with color-matched epoxy mastic." },
      { step: 4, title: "Diamond Polishing", description: "Graduating from 100 to 3000 grit for a stunning mirror shine." },
    ],
    faqs: [
      { question: "Why is white cement necessary for Italian marble?", answer: "Standard grey cement leaches through the porous crystalline matrix of Italian marble, permanently darkening the stone." },
      { question: "How long does diamond polishing take?", answer: "A typical 1,000 sq ft apartment requires 7 to 10 days of continuous multi-stage honing and buffing." },
    ],
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", alt: "Glossy Italian marble floor with reflective mirror polish in Mumbai flat" },
      { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80", alt: "Book-matched natural marble stone flooring in living room" },
      { url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80", alt: "Mirror diamond buffed natural stone floor with liquid shine" },
      { url: "/images/services/vitrified-tile-flooring.jpg", alt: "Precision floor slab installation and stone leveling" },
    ],
    tags: ["Italian Marble", "Diamond Polish", "Statuario", "Luxury Flooring", "Vein Match"],
    serviceAreas: ["Kandivali East", "Borivali West", "Bandra", "Andheri West", "Juhu"],
  },

  // ==========================================
  // 6. PLUMBING WORK (3 items)
  // ==========================================
  {
    id: "plumb-complete-concealed",
    slug: "concealed-cpvc-and-upvc-bathroom-plumbing",
    category: "Plumbing Work",
    title: "Concealed, Open & Exterior Plumbing Work & Diverters",
    shortDescription:
      "Wall chasing, concealed CPVC/UPVC pipes, open & exterior building plumbing lines, shower diverters, and pressure testing.",
    longDescription:
      "Zero leaks, whisper-quiet water flow, and optimal shower pressure. Our certified master plumbers execute complete concealed bathroom and kitchen plumbing installations using Astral or Ashirvad lead-free CPVC pipes. Every joint is solvent-welded with heavy-duty cement, clamped securely inside masonry grooves, and hydro-tested up to 10 bar pressure for 24 hours before wall plastering.",
    startingPrice: 1200,
    unit: "per point",
    durationEstimate: "4 - 8 working days",
    rating: 4.94,
    reviewsCount: 42,
    featured: true,
    whatsIncluded: [
      "Astral / Ashirvad SDR 11 hot and cold CPVC concealed pipeline layout",
      "Groove cutting using electric wall chasers for clean masonry channels",
      "Concealed body installation for Jaquar / Kohler 3-in-1 shower diverters",
      "Wall-hung WC concealed cistern frame fixing (Geberit / Grohe)",
      "P-trap and multi-floor drain line connection with odor seals",
      "10-bar hydraulic hand pump pressure test to guarantee 100% leak-proof joints",
    ],
    processSteps: [
      { step: 1, title: "Wall Chasing", description: "Marking and channeling clean recesses for hot & cold supply lines." },
      { step: 2, title: "Pipeline Welding", description: "Solvent welding pipes with proper expansion looping." },
      { step: 3, title: "Hydrostatic Pressure Test", description: "Pumping lines with 10 kg/cm² pressure to test joint integrity." },
      { step: 4, title: "Plaster Sealing", description: "Mortar infill and waterproofing wrap around all pipe entries." },
    ],
    faqs: [
      { question: "Can you install concealed wall-hung commodes?", answer: "Yes, we install heavy steel concealed cistern frames from Geberit, Grohe, and Kohler tested to support 400 kg." },
      { question: "Do you supply the CPVC pipes and fittings?", answer: "We offer both labor-only and complete branded material supply contracts with dealer invoices." },
    ],
    coverImage: "/images/services/concealed-plumbing.jpg",
    galleryImages: [
      { url: "/images/services/concealed-plumbing.jpg", alt: "Wall-chased concealed CPVC piping, brass shower diverter valve, and hydrostatic pressure gauge" },
      { url: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80", alt: "Master plumber tools, pressure gauges, and concealed pipeline fitting" },
      { url: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1200&q=80", alt: "CPVC hot & cold water piping layout inside masonry wall channel" },
      { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", alt: "Modern finished bathroom with concealed fixtures and diverter" },
    ],
    tags: ["Plumbing Work", "CPVC", "Astral", "Concealed Diverter", "Jaquar / Kohler"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Goregaon"],
  },
  {
    id: "plumb-sanitary-fitting",
    slug: "sanitaryware-and-cp-bath-fitting-installation",
    category: "Plumbing Work",
    title: "Sanitaryware & Luxury CP Fitting Installation",
    shortDescription:
      "Precision installation of rain showers, vanity basins, sensor faucets, wall-hung WCs, and glass shower partition seals.",
    longDescription:
      "Upgrade your bathroom's finishing touches with surgical precision. We mount designer countertop basins, single-lever basin mixers, ceiling rain showers, health faucets, and sleek frameless glass shower enclosures without cracking tiles or scratching delicate chrome and matte black finishes.",
    startingPrice: 450,
    unit: "per visit",
    durationEstimate: "1 - 2 working days",
    rating: 4.88,
    reviewsCount: 33,
    whatsIncluded: [
      "Diamond hole-saw tile drilling to avoid hairline tile fractures",
      "Mounting of wall-hung commode, soft-close hydraulic seat covers, and flush plates",
      "Single-lever mixer and thermostatic rain shower head calibration",
      "Silicone anti-fungal perimeter bead around vanity basins and mirrors",
      "Thorough pressure and drainage flow testing across all outlets",
    ],
    processSteps: [
      { step: 1, title: "Inspection & Layout", description: "Aligning tap heights and shower head projections." },
      { step: 2, title: "Diamond Core Drilling", description: "Drilling clean holes through tough vitrified porcelain tiles." },
      { step: 3, title: "Fixture Mounting", description: "Connecting braided hoses with Teflon tape and brass adaptors." },
      { step: 4, title: "Water Flow Tuning", description: "Adjusting aerator spray patterns and checking for drips." },
    ],
    faqs: [
      { question: "Will drilling through tiles break them?", answer: "No, we use water-cooled diamond glass & tile core drill bits that cut cleanly through tiles without cracking." },
      { question: "Do you install shower enclosures?", answer: "Yes, we install toughened glass sliding and hinge partitions with magnetic splash seals." },
    ],
    coverImage: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80", alt: "Chrome luxury rain shower, diverter valve, and vanity basin mixer in Mumbai flat" },
      { url: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80", alt: "Designer countertop vanity sink with tall basin mixer tap" },
      { url: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80", alt: "Ceiling mounted rain shower head and glass shower partition" },
      { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", alt: "Wall-hung commode with soft-close seat and pneumatic flush plate" },
    ],
    tags: ["Sanitaryware", "CP Fittings", "Rain Shower", "Basin Mixer", "Jaquar"],
    serviceAreas: ["Kandivali East", "Thakur Village", "Borivali", "Malad", "Goregaon"],
  },
  {
    id: "plumb-leak-detection",
    slug: "seepage-inspection-and-drainage-pipe-repair",
    category: "Plumbing Work",
    title: "Seepage Inspection & Main Drainage Stack Repair",
    shortDescription:
      "Acoustic & thermal leak detection, building vertical duct pipe replacement, and anti-clog drainage line clearing.",
    longDescription:
      "Damp patches on ceilings and peeling wall paint indicate hidden pipe failures or deteriorated building duct lines. We diagnose concealed water leaks using non-destructive moisture scanners and acoustic listening rods, replace corroded cast-iron or PVC vertical stacks in building duct areas, and install access cleanouts.",
    startingPrice: null,
    unit: "Price on request",
    durationEstimate: "2 - 5 working days",
    rating: 4.92,
    reviewsCount: 28,
    whatsIncluded: [
      "Thermal and acoustic non-invasive seepage assessment",
      "Building duct pipeline inspection and bracket replacement",
      "High-pressure water jetting to clear stubborn fat and hair blockages",
      "Replacement with heavy-duty Prince / Supreme ring-fit SWR drainage pipes",
      "Chemical injection grouting to stop active slab leakages immediately",
    ],
    processSteps: [
      { step: 1, title: "Source Tracing", description: "Detecting exact origin of seepage (freshwater vs sewer line)." },
      { step: 2, title: "Targeted Opening", description: "Minimizing demolition to the exact fault point." },
      { step: 3, title: "Pipe Replacement", description: "Fitting leak-proof rubber ring joint SWR conduits." },
      { step: 4, title: "Waterproofing Barrier", description: "Polymer membrane reinstatement around repaired points." },
    ],
    faqs: [
      { question: "Can you fix building duct pipes at high floors?", answer: "Yes, our certified plumbers use safety harnesses and scaffolding for external building duct lines." },
      { question: "Do you offer chemical pressure grouting?", answer: "Yes, we inject polyurethane chemical grout into hairline concrete fractures to arrest active leaks." },
    ],
    coverImage: "/images/services/seepage-drainage-repair.jpg",
    galleryImages: [
      { url: "/images/services/seepage-drainage-repair.jpg", alt: "Site engineer inspecting vertical building drainage stack pipe and wall moisture levels" },
      { url: "/images/services/concealed-plumbing.jpg", alt: "Hydrostatic pressure gauge testing on concealed water supply pipelines" },
      { url: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80", alt: "Acoustic moisture inspection and pressure leak testing equipment" },
      { url: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1200&q=80", alt: "Heavy duty PVC ring-fit drainage stack replacement in building duct" },
    ],
    tags: ["Leak Detection", "Seepage Repair", "Duct Pipeline", "Drainage", "Grouting"],
    serviceAreas: ["Kandivali East", "Kandivali West", "Borivali", "Malad", "Dahisar"],
  },
];

// Helper functions for easy querying
export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getServicesByCategory(category: ServiceCategory): ServiceItem[] {
  return SERVICES.filter((s) => s.category === category);
}

export function getFeaturedServices(): ServiceItem[] {
  return SERVICES.filter((s) => s.featured);
}

export function getSimilarServices(service: ServiceItem, limit = 3): ServiceItem[] {
  return SERVICES.filter((s) => s.category === service.category && s.id !== service.id).slice(0, limit);
}
