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
    slug: "raw-gold-bar",
    name: "Raw Gold Bar",
    category: "gold",
    type: "Gold Bar",
    purity: "900 - 950",
    origin: "Mutare · Zimbabwe",
    availability: "In Stock",
    priceIndicator: "1 kg",
    gradient: "from-amber-500/30 via-gold/20 to-transparent",
    summary:
      "Raw gold bars sourced directly from Mutare, Zimbabwe, with minimal refinement.",
    specs: [
      { label: "Weight", value: "1 kg" },
      { label: "Purity", value: "90% - 95% Au" },
      { label: "Certification", value: "Independent assay" },
      { label: "Origin", value: "Mutare, Zimbabwe" },
    ],
  },
  {
    slug: "cast-gold-nugget",
    name: "Natural Gold Nugget",
    category: "gold",
    type: "Gold Nugget",
    purity: "916 - 958",
    origin: "Zimbabwe · Mutare",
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
    origin: "Zimbabwe · Mutare",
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
    origin: "Mutare · Zimbabwe",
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
    slug: "melted-gold",
    name: "Melted Gold",
    category: "gold",
    type: "Melted Gold",
    purity: "850 - 900",
    origin: "Mutare · Zimbabwe",
    availability: "Limited",
    priceIndicator: "500 g - 1 kg",
    gradient: "from-yellow-600/25 via-gold/15 to-transparent",
    summary:
      "Melted gold sourced directly from Mutare, Zimbabwe, with minimal refinement.",
    specs: [
      { label: "Weight", value: "500 g – 1 kg" },
      { label: "Purity", value: "85% – 90% Au" },
      { label: "Certification", value: "Independent assay" },
      { label: "Origin", value: "Mutare, Zimbabwe" },
    ],
  },
  {
    slug: "investment-diamond",
    name: "Certified Zimbabwean Diamond",
    category: "gemstones",
    type: "Diamond",
    purity: "VVS1 · D",
    origin: "Certified · Zimbabwe",
    availability: "Limited",
    priceIndicator: "1-5 ct",
    gradient: "from-sky-400/25 via-white/10 to-transparent",
    summary:
      "GIA-graded diamonds sourced from Zimbabwe, selected for brilliance, clarity, and long-term value.",
    specs: [
      { label: "Carat", value: "1.0 – 5.0 ct" },
      { label: "Grade", value: "D – F · VVS" },
      { label: "Cut", value: "Excellent" },
      { label: "Certificate", value: "GIA / IGI" },
    ],
  },
  {
    slug: "raw-diamond",
    name: "Raw Diamond",
    category: "gemstones",
    type: "Raw Diamond",
    purity: "Variable",
    origin: "Certified · Zimbabwe",
    availability: "Limited",
    priceIndicator: "1-10 ct",
    gradient: "from-sky-400/25 via-white/10 to-transparent",
    summary:
      "Raw diamonds sourced from Zimbabwe, selected for their natural beauty and potential.",
    specs: [
      { label: "Carat", value: "1.0 – 10.0 ct" },
      { label: "Grade", value: "Variable" },
      { label: "Cut", value: "Natural" },
      { label: "Certificate", value: "GIA / IGI" },
    ],
  },
  {
    slug: "industrial-diamond",
    name: "Industrial Diamond",
    category: "gemstones",
    type: "Industrial Diamond",
    purity: "Variable",
    origin: "Certified · Zimbabwe",
    availability: "In Stock",
    priceIndicator: "5-20 ct",
    gradient: "from-sky-400/25 via-white/10 to-transparent",
    summary:
      "Industrial-grade diamonds sourced from Zimbabwe, ideal for cutting and drilling applications.",
    specs: [
      { label: "Carat", value: "5.0 – 20.0 ct" },
      { label: "Grade", value: "Industrial" },
      { label: "Cut", value: "Natural" },
      { label: "Certificate", value: "GIA / IGI" },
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

export const investmentPackages: InvestmentPackage[] = [];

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
  { value: "$1.2B", label: "Assets under management" },
  { value: "24", label: "Countries served" },
  { value: "5,200+", label: "Verified investors" },
  { value: "10 yrs", label: "Operating heritage" },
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
      "Aurelia's transparency and ethical sourcing from Zimbabwe are unmatched. Their diamonds and gold are of the highest quality.",
    name: "Tapiwa Ndlovu",
    role: "Private Investor",
    location: "Harare, Zimbabwe",
  },
  {
    quote:
      "The diamond portfolio they curated for our family office has consistently outperformed our expectations.",
    name: "Chenai Mupfumira",
    role: "Family Office Principal",
    location: "Johannesburg, South Africa",
  },
  {
    quote:
      "From due diligence to allocation, every step felt institutional-grade. This is how precious-asset investing should work.",
    name: "Kudakwashe Chikomo",
    role: "Sovereign Fund Advisor",
    location: "Dubai, UAE",
  },
];

export const partners = [
  "GIA",
  "Kimberley Process",
  "OECD",
  "Zimbabwe Mining Development Corporation",
];

export const certifications = [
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
  {
    title: "Zimbabwe Mining Development Corporation",
    body: "Certified and accredited by the Zimbabwe Mining Development Corporation for ethical mining practices.",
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
    name: "Mutare Gold Mine",
    location: "Mutare, Zimbabwe",
    resource: "Gold",
    status: "Producing",
    description:
      "Our flagship gold operation in Mutare, known for high-purity gold and ethical mining practices.",
  },
  {
    name: "Diamond Fields",
    location: "Mutare, Zimbabwe",
    resource: "Diamond",
    status: "Producing",
    description:
      "Ethically sourced diamonds from the rich fields of Mutare, certified for quality and provenance.",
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
export const news: NewsItem[] = [];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};
export const leadership: TeamMember[] = [
  {
    name: "Tatenda Mpofu",
    role: "Co-Founder & Chief Executive",
    bio: "A Zimbabwean entrepreneur with over 15 years of experience in precious metals and mining investments.",
    initials: "TM",
  },
  {
    name: "Rumbidzai Chikomo",
    role: "Co-Founder & Chief Investment Officer",
    bio: "A seasoned investment professional specializing in ethical sourcing and sustainable mining practices.",
    initials: "RC",
  },
];

export const communityHighlights = [
  {
    title: "Aurelia Community",
    members: "Open to everyone",
    description: "A space for anyone interested in precious assets, from investors to collectors.",
  },
];

export const faqs = [
  {
    question: "How is my investment secured?",
    answer:
      "All physical assets are allocated in your name and stored in fully insured, accredited vaults. You receive registered serial numbers and independent assay certificates.",
  },
  {
    question: "Who can open an account?",
    answer:
      "We serve verified international investors and buyers. All clients complete KYC/AML verification. Access is subject to regional eligibility and regulatory requirements.",
  },
  {
    question: "What is the minimum investment?",
    answer:
      "Our investment packages start at $25,000, with larger allocations available for institutional partnerships.",
  },
  {
    question: "Can I sell my assets back?",
    answer:
      "Yes. Our assets carry a buy-back guarantee, with structured liquidity windows outlined in your agreement.",
  },
  {
    question: "Are the diamonds certified?",
    answer:
      "Every diamond is accompanied by reports from leading laboratories such as GIA or IGI, confirming origin, grade, and treatment status.",
  },
  {
    question: "How do I track performance?",
    answer:
      "Your investor dashboard provides real-time holdings, valuations, statements, and secure messaging with your dedicated advisor.",
  },
];
