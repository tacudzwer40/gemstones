export type ProductCategory = "gold" | "gemstones";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  type: string;
  purity: string;
  origin: string;
  availability: "In Stock" | "Limited" | "By Allocation";
  priceIndicator: string;
  gradient: string;
  summary: string;
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "london-good-delivery-bar",
    name: "London Good Delivery Bar",
    category: "gold",
    type: "Gold Bar",
    purity: "999.9",
    origin: "Egypt · Eastern Desert",
    availability: "In Stock",
    priceIndicator: "400 oz",
    gradient: "from-amber-500/30 via-gold/20 to-transparent",
    summary:
      "LBMA-accredited 400 oz investment bar, the global benchmark for institutional gold reserves.",
    specs: [
      { label: "Weight", value: "12.4 kg (400 oz)" },
      { label: "Purity", value: "99.99% Au" },
      { label: "Certification", value: "LBMA Good Delivery" },
      { label: "Serial", value: "Laser-etched & registered" },
    ],
  },
  {
    slug: "cast-gold-nugget",
    name: "Natural Gold Nugget",
    category: "gold",
    type: "Gold Nugget",
    purity: "916 - 958",
    origin: "Egypt · Sukari Region",
    availability: "Limited",
    priceIndicator: "50-500 g",
    gradient: "from-gold/30 via-amber-600/20 to-transparent",
    summary:
      "Hand-selected alluvial nuggets prized by collectors for their natural form and rarity.",
    specs: [
      { label: "Weight", value: "50 g – 500 g" },
      { label: "Purity", value: "22 – 23 karat" },
      { label: "Form", value: "Natural alluvial" },
      { label: "Certificate", value: "Independent assay" },
    ],
  },
  {
    slug: "investment-gold-dust",
    name: "Refined Gold Dust",
    category: "gold",
    type: "Gold Dust",
    purity: "850 - 920",
    origin: "Egypt · Nile Basin",
    availability: "By Allocation",
    priceIndicator: "per kg",
    gradient: "from-yellow-600/25 via-gold/15 to-transparent",
    summary:
      "Ethically sourced placer gold dust, assayed and sealed for onward refining or investment.",
    specs: [
      { label: "Lot size", value: "1 kg – 25 kg" },
      { label: "Purity", value: "85% – 92% Au" },
      { label: "Handling", value: "Tamper-evident seals" },
      { label: "Logistics", value: "Insured vault transfer" },
    ],
  },
  {
    slug: "raw-gold-ore",
    name: "Raw Gold Ore",
    category: "gold",
    type: "Raw Gold",
    purity: "Variable",
    origin: "Egypt · Eastern Desert",
    availability: "By Allocation",
    priceIndicator: "per tonne",
    gradient: "from-orange-700/25 via-gold/15 to-transparent",
    summary:
      "Direct-from-mine ore parcels for refiners and industrial partners under offtake agreements.",
    specs: [
      { label: "Grade", value: "3 – 12 g/t" },
      { label: "Parcel", value: "Container lots" },
      { label: "Compliance", value: "OECD due diligence" },
      { label: "Terms", value: "Offtake / spot" },
    ],
  },
  {
    slug: "investment-diamond",
    name: "Certified Investment Diamond",
    category: "gemstones",
    type: "Diamond",
    purity: "VVS1 · D",
    origin: "Certified · Kimberley Process",
    availability: "Limited",
    priceIndicator: "1-5 ct",
    gradient: "from-sky-400/25 via-white/10 to-transparent",
    summary:
      "GIA-graded, conflict-free diamonds selected for colour, clarity and long-term store of value.",
    specs: [
      { label: "Carat", value: "1.0 – 5.0 ct" },
      { label: "Grade", value: "D – F · VVS" },
      { label: "Cut", value: "Excellent" },
      { label: "Certificate", value: "GIA / IGI" },
    ],
  },
  {
    slug: "burmese-ruby",
    name: "Pigeon's Blood Ruby",
    category: "gemstones",
    type: "Ruby",
    purity: "Untreated",
    origin: "Mogok Valley",
    availability: "Limited",
    priceIndicator: "2-8 ct",
    gradient: "from-rose-600/30 via-red-500/15 to-transparent",
    summary:
      "The world's most coveted ruby colour, untreated and accompanied by gemological reports.",
    specs: [
      { label: "Carat", value: "2.0 – 8.0 ct" },
      { label: "Colour", value: "Pigeon's blood" },
      { label: "Treatment", value: "None" },
      { label: "Certificate", value: "GRS / SSEF" },
    ],
  },
  {
    slug: "colombian-emerald",
    name: "Colombian Emerald",
    category: "gemstones",
    type: "Emerald",
    purity: "Insignificant oil",
    origin: "Muzo",
    availability: "In Stock",
    priceIndicator: "1-6 ct",
    gradient: "from-emerald/30 via-emerald-dark/15 to-transparent",
    summary:
      "Vivid green Muzo emeralds, the signature stone of our house and a collector favourite.",
    specs: [
      { label: "Carat", value: "1.0 – 6.0 ct" },
      { label: "Colour", value: "Vivid green" },
      { label: "Origin", value: "Muzo, Colombia" },
      { label: "Certificate", value: "Gübelin" },
    ],
  },
  {
    slug: "ceylon-sapphire",
    name: "Ceylon Blue Sapphire",
    category: "gemstones",
    type: "Sapphire",
    purity: "Heat only",
    origin: "Ratnapura",
    availability: "In Stock",
    priceIndicator: "2-7 ct",
    gradient: "from-blue-600/30 via-indigo-500/15 to-transparent",
    summary:
      "Royal blue Ceylon sapphires with exceptional brilliance and durability for heirloom pieces.",
    specs: [
      { label: "Carat", value: "2.0 – 7.0 ct" },
      { label: "Colour", value: "Royal blue" },
      { label: "Origin", value: "Sri Lanka" },
      { label: "Certificate", value: "GRS" },
    ],
  },
  {
    slug: "tanzanite-aaa",
    name: "AAA Tanzanite",
    category: "gemstones",
    type: "Tanzanite",
    purity: "AAA",
    origin: "Merelani Hills",
    availability: "Limited",
    priceIndicator: "3-10 ct",
    gradient: "from-violet-600/30 via-purple-500/15 to-transparent",
    summary:
      "A gemstone a thousand times rarer than diamond, found only at the foot of Kilimanjaro.",
    specs: [
      { label: "Carat", value: "3.0 – 10.0 ct" },
      { label: "Grade", value: "AAA" },
      { label: "Colour", value: "Violet-blue" },
      { label: "Certificate", value: "IGI" },
    ],
  },
];

export type InvestmentPackage = {
  name: string;
  tier: string;
  minimum: string;
  horizon: string;
  targetReturn: string;
  highlight?: boolean;
  features: string[];
};

export const investmentPackages: InvestmentPackage[] = [
  {
    name: "Bullion Reserve",
    tier: "Entry",
    minimum: "$25,000",
    horizon: "12 months",
    targetReturn: "8 – 11% p.a.",
    features: [
      "Allocated LBMA gold",
      "Fully insured vaulting",
      "Quarterly statements",
      "Buy-back guarantee",
    ],
  },
  {
    name: "Gemstone Growth",
    tier: "Signature",
    minimum: "$100,000",
    horizon: "24 – 36 months",
    targetReturn: "14 – 19% p.a.",
    highlight: true,
    features: [
      "Curated certified gemstones",
      "Dedicated portfolio manager",
      "Private acquisition access",
      "Priority liquidity window",
      "Annual valuation review",
    ],
  },
  {
    name: "Mining Partnership",
    tier: "Institutional",
    minimum: "$500,000",
    horizon: "36 – 60 months",
    targetReturn: "20 – 28% p.a.",
    features: [
      "Direct mine offtake share",
      "Board-level reporting",
      "ESG & compliance oversight",
      "Structured exit options",
    ],
  },
];

export const investmentProcess = [
  {
    step: "01",
    title: "Consultation",
    description:
      "A dedicated advisor understands your objectives, risk appetite and liquidity needs.",
  },
  {
    step: "02",
    title: "Due Diligence",
    description:
      "We complete KYC/AML verification and share audited assets, certificates and licenses.",
  },
  {
    step: "03",
    title: "Allocation",
    description:
      "Your capital is allocated to insured, allocated assets held in accredited vaults.",
  },
  {
    step: "04",
    title: "Growth & Reporting",
    description:
      "Track performance through your dashboard with transparent, on-demand reporting.",
  },
];

export type Stat = { value: string; label: string };
export const stats: Stat[] = [
  { value: "$2.4B", label: "Assets under management" },
  { value: "48", label: "Countries served" },
  { value: "12,400+", label: "Verified investors" },
  { value: "17 yrs", label: "Operating heritage" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  location: string;
};
export const testimonials: Testimonial[] = [
  {
    quote:
      "Aurelia's transparency and vaulting standards are the best I have encountered in twenty years of precious-metal investing.",
    name: "Jonathan Reyes",
    role: "Private Investor",
    location: "London, UK",
  },
  {
    quote:
      "The gemstone portfolio they curated for our family office has consistently outperformed our expectations.",
    name: "Amelia Chen",
    role: "Family Office Principal",
    location: "Singapore",
  },
  {
    quote:
      "From due diligence to allocation, every step felt institutional-grade. This is how precious-asset investing should work.",
    name: "Khalid Al-Mansoori",
    role: "Sovereign Fund Advisor",
    location: "Dubai, UAE",
  },
];

export const partners = [
  "LBMA",
  "GIA",
  "Kimberley Process",
  "OECD",
  "Gübelin",
  "SSEF",
];

export const certifications = [
  {
    title: "LBMA Good Delivery",
    body: "Accredited for the responsible sourcing and refining of investment-grade gold.",
  },
  {
    title: "Kimberley Process",
    body: "Fully compliant conflict-free sourcing across our entire diamond supply chain.",
  },
  {
    title: "ISO 9001 & 14001",
    body: "Certified quality management and environmental stewardship across operations.",
  },
  {
    title: "OECD Due Diligence",
    body: "Aligned to OECD guidance for responsible mineral supply chains.",
  },
];

export type Mine = {
  name: string;
  location: string;
  resource: string;
  status: string;
  description: string;
};
export const mines: Mine[] = [
  {
    name: "Sukari Ridge",
    location: "Eastern Desert, Egypt",
    resource: "Gold",
    status: "Producing",
    description:
      "Our flagship open-pit and underground gold operation with a multi-decade resource life.",
  },
  {
    name: "Aswan Alluvial Fields",
    location: "Upper Egypt",
    resource: "Gold · Placer",
    status: "Producing",
    description:
      "Low-impact alluvial recovery producing natural nuggets and high-purity gold dust.",
  },
  {
    name: "Emerald Valley Concession",
    location: "Cross-border partnership",
    resource: "Emerald · Beryl",
    status: "Expansion",
    description:
      "A partnership concession supplying the vivid green emeralds that define our house.",
  },
];

export type NewsItem = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  readTime: string;
};
export const news: NewsItem[] = [
  {
    slug: "gold-reaches-new-highs",
    title: "Gold reaches record highs amid global uncertainty",
    category: "Market",
    date: "2026-06-28",
    excerpt:
      "Safe-haven demand pushes bullion to fresh records as central banks accelerate reserve accumulation.",
    readTime: "4 min",
  },
  {
    slug: "aurelia-expands-vaulting",
    title: "Aurelia expands allocated vaulting capacity in London & Zurich",
    category: "Company",
    date: "2026-06-15",
    excerpt:
      "New capacity strengthens security and liquidity for our growing international investor base.",
    readTime: "3 min",
  },
  {
    slug: "emerald-market-outlook",
    title: "The 2026 emerald market outlook for collectors",
    category: "Insight",
    date: "2026-05-30",
    excerpt:
      "Why fine untreated emeralds continue to command premium valuations at global auctions.",
    readTime: "6 min",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};
export const leadership: TeamMember[] = [
  {
    name: "Nadia El-Amin",
    role: "Founder & Chief Executive",
    bio: "Three decades in precious-metal trading and mine development across MENA and Europe.",
    initials: "NE",
  },
  {
    name: "Marcus Thorne",
    role: "Chief Investment Officer",
    bio: "Former commodities desk head structuring institutional precious-asset portfolios.",
    initials: "MT",
  },
  {
    name: "Priya Nair",
    role: "Head of Gemology",
    bio: "GIA graduate gemologist leading authentication, grading and provenance.",
    initials: "PN",
  },
  {
    name: "David Okonkwo",
    role: "Chief Operating Officer",
    bio: "Oversees mining operations, ESG compliance and global logistics.",
    initials: "DO",
  },
];

export const communityHighlights = [
  {
    title: "Investor Roundtable",
    members: "1,240 members",
    description: "Monthly discussions on precious-asset strategy with senior advisors.",
  },
  {
    title: "Gemstone Collectors",
    members: "860 members",
    description: "A community for connoisseurs of rare, certified coloured stones.",
  },
  {
    title: "Mining & ESG",
    members: "540 members",
    description: "Transparency updates and dialogue on responsible sourcing.",
  },
];

export const faqs = [
  {
    question: "How is my investment secured?",
    answer:
      "All physical assets are allocated in your name and stored in fully insured, accredited vaults in London and Zurich. You receive registered serial numbers and independent assay certificates.",
  },
  {
    question: "Who can open an account?",
    answer:
      "We serve verified international investors and buyers. All clients complete KYC/AML verification. Access is subject to regional eligibility and regulatory requirements.",
  },
  {
    question: "What is the minimum investment?",
    answer:
      "Our Bullion Reserve package starts at $25,000, with Signature and Institutional tiers available for larger allocations and mining partnerships.",
  },
  {
    question: "Can I sell my assets back?",
    answer:
      "Yes. Bullion carries a buy-back guarantee, and gemstone and partnership tiers include structured liquidity windows outlined in your agreement.",
  },
  {
    question: "Are the gemstones certified?",
    answer:
      "Every gemstone is accompanied by reports from leading laboratories such as GIA, GRS, SSEF or Gübelin, confirming origin, grade and treatment status.",
  },
  {
    question: "How do I track performance?",
    answer:
      "Your investor dashboard provides real-time holdings, valuations, statements and secure messaging with your dedicated advisor.",
  },
];
