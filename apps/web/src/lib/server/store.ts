import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { hashPassword } from "@/lib/server/crypto";
import type {
  AnalyticsState,
  AuditLogRecord,
  CommunityPost,
  InquiryKind,
  InquiryRecord,
  InquiryStatus,
  InteractionEventType,
  PermanentBanRecord,
  PostTopic,
  PrivateMessageRecord,
  PublicUser,
  SiteSettings,
  StoneAvailability,
  StoneCategory,
  StoneRecord,
  StoneSpec,
  StoreDatabase,
  UserRecord,
} from "@/lib/types";

const DATA_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), ".data");
const DATA_FILE = process.env.AURELIA_DATA_FILE || path.join(DATA_DIR, "aurelia-store.json");

function createId(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(6).toString("hex")}`;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function createRecentDailySeries(): AnalyticsState["daily"] {
  const days: AnalyticsState["daily"] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      views: 0,
      interactions: 0,
      joins: 0,
      blocked: 0,
    });
  }
  return days;
}

function createInitialDatabase(): StoreDatabase {
  const now = new Date().toISOString();
  const admin1Email = normalizeEmail(process.env.ADMIN1_EMAIL || "admin1@aurelia.com");
  const admin2Email = normalizeEmail(process.env.ADMIN2_EMAIL || "admin2@aurelia.com");
  const admin1Pass = process.env.ADMIN1_PASSWORD || "BoldMineralsAdmin1!2026";
  const admin2Pass = process.env.ADMIN2_PASSWORD || "BoldMineralsAdmin2!2026";

  const stones: StoneRecord[] = [
    {
      id: "stone_emerald_1",
      slug: "sandawana-investment-emerald",
      name: "Sandawana Investment Emerald",
      category: "gemstones",
      type: "Emerald",
      purity: "AAA · Vivid Green",
      origin: "Sandawana Belt · Certified",
      availability: "Limited",
      priceIndicator: "$48,000 – $65,000",
      gradient: "from-emerald-500/35 via-emerald-900/25 to-transparent",
      summary:
        "Deep saturated green natural emerald parcel with rare clarity and full gemological provenance, curated for private collectors and long-term stone funds.",
      investmentThesis:
        "Fine untreated emeralds with rich chromium saturation have demonstrated resilient multi-year appreciation due to constrained global primary production.",
      specs: [
        { label: "Carat Weight", value: "3.80 ct (Matched Pair / Lot)" },
        { label: "Color Grade", value: "Vivid Forest Green" },
        { label: "Treatment", value: "Minor Cedar Oil / Certified" },
        { label: "Certification", value: "GIA / SSEF Report" },
      ],
      featured: false,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_diamond_1",
      slug: "investment-diamond",
      name: "Certified VVS1 Investment Diamond",
      category: "gemstones",
      type: "Diamond",
      purity: "VVS1 · Color D",
      origin: "GIA Certified · Vault Held",
      availability: "Limited",
      priceIndicator: "$24,500 – $110,000",
      gradient: "from-sky-400/25 via-white/10 to-transparent",
      imageUrl: "/diamond.png",
      summary:
        "GIA-graded colorless D-VVS1 investment diamonds selected for optical brilliance, scarcity, and institutional liquidity.",
      investmentThesis:
        "Top-tier D-color, VVS1 clarity stones act as concentrated, portable stores of value recognized across international bullion and gem exchanges.",
      specs: [
        { label: "Carat", value: "1.0 – 5.0 ct" },
        { label: "Grade", value: "D – F · VVS1" },
        { label: "Cut", value: "Ideal / Excellent" },
        { label: "Certificate", value: "GIA / IGI" },
      ],
      featured: true,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_ruby_1",
      slug: "royal-pigeon-blood-ruby",
      name: "Royal Pigeon-Blood Ruby",
      category: "gemstones",
      type: "Ruby",
      purity: "Unheated · Vivid Red",
      origin: "Certified · Vault Allocated",
      availability: "By Allocation",
      priceIndicator: "$55,000 – $85,000",
      gradient: "from-rose-600/35 via-red-900/25 to-transparent",
      summary:
        "Rare unheated corundum exhibiting prized crimson fluorescence and crystal transparency, accompanied by independent laboratory dossier.",
      investmentThesis:
        "Unheated pigeon-blood rubies above 2 carats represent one of the highest price-per-carat asset classes in the fine gemstone market.",
      specs: [
        { label: "Carat Weight", value: "2.60 ct" },
        { label: "Color", value: "Pigeon-Blood Crimson" },
        { label: "Treatment", value: "No Thermal Enhancement" },
        { label: "Certification", value: "GRS / GIA" },
      ],
      featured: false,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_sapphire_1",
      slug: "imperial-velvet-sapphire",
      name: "Imperial Velvet Blue Sapphire",
      category: "gemstones",
      type: "Sapphire",
      purity: "Natural · Royal Blue",
      origin: "Certified · Insured Custody",
      availability: "In Stock",
      priceIndicator: "$32,000 – $46,000",
      gradient: "from-blue-600/35 via-indigo-900/25 to-transparent",
      summary:
        "Cushion-cut royal blue sapphire prized for velvety saturation and clean crystalline structure, available for direct vault allocation.",
      investmentThesis:
        "Natural blue sapphires over 4 carats attract strong collector demand in Europe, the Middle East, and Asia.",
      specs: [
        { label: "Carat Weight", value: "4.10 ct" },
        { label: "Color", value: "Royal Velvet Blue" },
        { label: "Clarity", value: "Loupe Clean" },
        { label: "Certificate", value: "GIA / Gubelin" },
      ],
      featured: false,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_tanzanite_1",
      slug: "rare-trichroic-tanzanite",
      name: "Rare Trichroic Tanzanite Parcel",
      category: "gemstones",
      type: "Tanzanite",
      purity: "AA+ · Deep Violet-Blue",
      origin: "Certified · Single-Source",
      availability: "In Stock",
      priceIndicator: "$14,000 – $22,000",
      gradient: "from-violet-600/35 via-purple-900/25 to-transparent",
      summary:
        "Vivid trichroic tanzanite displaying intense cobalt-violet hues and precision facet symmetry for diversified gemstone portfolios.",
      investmentThesis:
        "With finite single-belt geological reserves, top-grade blue-violet tanzanite offers asymmetric medium-term collector upside.",
      specs: [
        { label: "Carat Weight", value: "6.40 ct" },
        { label: "Color", value: "Vivid Violet-Blue" },
        { label: "Cut", value: "Precision Oval" },
        { label: "Certificate", value: "IGI / GIA" },
      ],
      featured: false,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_diamond_raw",
      slug: "raw-diamond",
      name: "Rough Investment Diamond Parcel",
      category: "gemstones",
      type: "Raw Diamond",
      purity: "Gem-Quality Rough",
      origin: "Kimberley Process Certified",
      availability: "Limited",
      priceIndicator: "1–10 ct lots",
      gradient: "from-sky-400/25 via-white/10 to-transparent",
      imageUrl: "/raw-diamond.jpg",
      summary:
        "Uncut octahedral rough diamonds curated for bespoke cutting partnerships and high-net-worth mineral allocations.",
      investmentThesis:
        "Direct rough acquisition enables experienced buyers and syndicate partners to capture cutting-margin value.",
      specs: [
        { label: "Carat", value: "1.0 – 10.0 ct" },
        { label: "Grade", value: "Gem-Quality Rough" },
        { label: "Compliance", value: "Kimberley Process" },
        { label: "Custody", value: "Sealed Vault Parcel" },
      ],
      featured: true,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_diamond_ind",
      slug: "industrial-diamond",
      name: "Industrial Diamond Lot",
      category: "gemstones",
      type: "Industrial Diamond",
      purity: "Industrial Grade",
      origin: "Certified · Wholesale",
      availability: "In Stock",
      priceIndicator: "5–20 ct lots",
      gradient: "from-slate-400/25 via-white/10 to-transparent",
      imageUrl: "/industrial-diamond.jpg",
      summary:
        "High-hardness industrial diamonds structured for precision tooling, drilling, and industrial offtake clients.",
      investmentThesis:
        "Consistent industrial demand provides stable turnover and offtake hedging within diversified mineral holdings.",
      specs: [
        { label: "Carat", value: "5.0 – 20.0 ct" },
        { label: "Grade", value: "Industrial" },
        { label: "Cut", value: "Natural Rough" },
        { label: "Certificate", value: "Assay Verified" },
      ],
      featured: true,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_gold_bar",
      slug: "raw-gold-bar",
      name: "Investment Gold Bullion Bar",
      category: "gold",
      type: "Gold Bar",
      purity: "950 Au",
      origin: "Assayed · Vault Custody",
      availability: "In Stock",
      priceIndicator: "1 kg",
      gradient: "from-amber-500/30 via-gold/20 to-transparent",
      imageUrl: "/raw-gold.jpg",
      summary:
        "Assayed investment gold bars backed by independent purity reports and insured international vault storage.",
      investmentThesis:
        "Physical bullion anchors gemstone portfolios with instant global liquidity and inflation protection.",
      specs: [
        { label: "Weight", value: "1 kg" },
        { label: "Purity", value: "90% – 95% Au" },
        { label: "Certification", value: "Independent assay" },
        { label: "Custody", value: "Allocated Vault" },
      ],
      featured: true,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_gold_nugget",
      slug: "cast-gold-nugget",
      name: "Natural Alluvial Gold Nugget",
      category: "gold",
      type: "Gold Nugget",
      purity: "916 – 958 Au",
      origin: "Alluvial · Collector Grade",
      availability: "Limited",
      priceIndicator: "50–500 g",
      gradient: "from-gold/30 via-amber-600/20 to-transparent",
      imageUrl: "/meltedgold.jpg",
      summary:
        "Hand-selected natural alluvial nuggets prized by collectors for organic formation and rarity.",
      investmentThesis:
        "Specimen-grade nuggets trade at collector premiums above spot gold weight.",
      specs: [
        { label: "Weight", value: "50 g – 500 g" },
        { label: "Purity", value: "22 – 23 karat" },
        { label: "Form", value: "Natural alluvial" },
        { label: "Certificate", value: "Independent assay" },
      ],
      featured: true,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "stone_gold_dust",
      slug: "investment-gold-dust",
      name: "Refined Gold Dust",
      category: "gold",
      type: "Gold Dust",
      purity: "850 – 920 Au",
      origin: "Assayed · Sealed Lot",
      availability: "By Allocation",
      priceIndicator: "per kg",
      gradient: "from-yellow-600/25 via-gold/15 to-transparent",
      imageUrl: "/refined.jpg",
      summary:
        "Ethically sourced placer gold dust, assayed and sealed for onward refining or institutional allocation.",
      investmentThesis:
        "Direct-source doré and placer parcels serve institutional refiners and commodity partners.",
      specs: [
        { label: "Lot size", value: "1 kg – 25 kg" },
        { label: "Purity", value: "85% – 92% Au" },
        { label: "Handling", value: "Tamper-evident seals" },
        { label: "Logistics", value: "Insured vault transfer" },
      ],
      featured: true,
      published: true,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const users: UserRecord[] = [
    {
      id: "usr_admin_1",
      name: "Primary Administrator",
      email: admin1Email,
      passwordHash: hashPassword(admin1Pass),
      role: "admin",
      country: "United Kingdom",
      communityMember: true,
      joinedCommunityAt: now,
      status: "active",
      notes: "Primary executive admin",
      createdAt: now,
      lastActiveAt: now,
    },
    {
      id: "usr_admin_2",
      name: "Operations Administrator",
      email: admin2Email,
      passwordHash: hashPassword(admin2Pass),
      role: "admin",
      country: "Switzerland",
      communityMember: true,
      joinedCommunityAt: now,
      status: "active",
      notes: "Secondary executive admin",
      createdAt: now,
      lastActiveAt: now,
    },
    {
      id: "usr_seed_1",
      name: "Marcus Thorne",
      email: "marcus.thorne@investor.example",
      passwordHash: hashPassword("InvestorPass123!"),
      role: "member",
      country: "United Kingdom",
      communityMember: true,
      joinedCommunityAt: "2026-10-12T09:30:00.000Z",
      status: "active",
      createdAt: "2026-10-12T09:30:00.000Z",
      lastActiveAt: now,
    },
    {
      id: "usr_seed_2",
      name: "Amelia Chen",
      email: "amelia.chen@familyoffice.example",
      passwordHash: hashPassword("InvestorPass123!"),
      role: "member",
      country: "Singapore",
      communityMember: true,
      joinedCommunityAt: "2026-11-04T14:15:00.000Z",
      status: "active",
      createdAt: "2026-11-04T14:15:00.000Z",
      lastActiveAt: now,
    },
    {
      id: "usr_seed_3",
      name: "Khalid Al-Mansoor",
      email: "khalid.m@sovereign.example",
      passwordHash: hashPassword("InvestorPass123!"),
      role: "member",
      country: "United Arab Emirates",
      communityMember: true,
      joinedCommunityAt: "2026-11-22T11:00:00.000Z",
      status: "active",
      createdAt: "2026-11-22T11:00:00.000Z",
      lastActiveAt: now,
    },
  ];

  const posts: CommunityPost[] = [
    {
      id: "post_official_1",
      authorId: "usr_admin_1",
      authorName: "Bold Minerals Advisory Desk",
      authorInitials: "AA",
      authorEmail: admin1Email,
      authorRole: "admin",
      topic: "Official Update",
      title: "New Q4 Sandawana Emerald & Unheated Ruby Parcels Released",
      content:
        "We have completed independent GIA and SSEF certification on three newly acquired gemstone parcels — including a 3.80 ct Sandawana Emerald and a 2.60 ct unheated Pigeon-Blood Ruby. Registered community investors can now review full specifications and submit allocation requests directly from the catalog.",
      pinned: true,
      isOfficialUpdate: true,
      likesCount: 18,
      likedByEmails: [],
      comments: [
        {
          id: "cmt_1",
          authorId: "usr_seed_2",
          authorName: "Amelia Chen",
          authorEmail: "amelia.chen@familyoffice.example",
          content: "Reviewed the emerald dossier — impressive saturation and clean provenance trail.",
          createdAt: "2026-12-10T10:15:00.000Z",
        },
      ],
      createdAt: "2026-12-09T09:00:00.000Z",
    },
    {
      id: "post_market_1",
      authorId: "usr_seed_1",
      authorName: "Marcus Thorne",
      authorInitials: "MT",
      authorEmail: "marcus.thorne@investor.example",
      authorRole: "member",
      topic: "Gemstones",
      title: "Portfolio balance: Colored Stones vs. D-VVS1 Diamonds",
      content:
        "We recently increased our allocation toward unheated rubies and vivid emeralds alongside core D-VVS1 diamonds. Curious how other family offices in the community are weighting rare colored stones for 2027.",
      pinned: false,
      isOfficialUpdate: false,
      likesCount: 11,
      likedByEmails: [],
      comments: [],
      createdAt: "2026-12-12T15:20:00.000Z",
    },
  ];

  const settings: SiteSettings = {
    siteName: "Bold Minerals Gemstones & Precious Assets",
    announcementEnabled: true,
    announcementText:
      "New certified Emeralds, Rubies & VVS1 Diamonds now open for international investor allocation · Worldwide access (excluding African countries).",
    maintenanceMode: false,
    communityOpen: true,
    geoBlockingEnabled: true,
    heroBadge: "Certified Gemstones & Precious Assets · Global Investors",
    heroTitle: "Investing in the Earth's rarest stones",
    heroSubtitle:
      "Discover rare emeralds, unheated rubies, royal sapphires, certified diamonds, and investment-grade bullion — ethically sourced, independently graded, and curated for international investors.",
    publicWebsiteUrl: "",
    movedToUrl: "",
  };

  const analytics: AnalyticsState = {
    uniqueVisitorIds: [],
    totalPageViews: 0,
    totalInteractions: 0,
    totalGeoBlocked: 0,
    interactionsByType: {
      page_view: 0,
      stone_view: 0,
      community_join: 0,
      community_post: 0,
      community_comment: 0,
      community_like: 0,
      community_share: 0,
      investment_request: 0,
      contact_inquiry: 0,
      geo_blocked: 0,
    },
    blockedByCountry: {},
    daily: createRecentDailySeries(),
    recentEvents: [],
    simulatedJoins: 0,
    interactionsSinceSimulation: 0,
    lastSimulationAt: now,
  };

  return {
    stones,
    users,
    permanentBans: [],
    posts,
    inquiries: [],
    messages: [],
    analytics,
    settings,
    auditLogs: [
      {
        id: createId("aud"),
        actorEmail: admin1Email,
        action: "SYSTEM_INITIALIZED",
        target: "platform",
        details: "Initial gemstone catalog, community updates, and geo-blocking initialized",
        createdAt: now,
      },
    ],
  };
}

let cachedDb: StoreDatabase | null = null;

function ensureDir() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function readDb(): StoreDatabase {
  // Always read from disk so changes written by any route or server bundle are seen.
  ensureDir();
  if (fs.existsSync(DATA_FILE)) {
    try {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as StoreDatabase;
      parsed.settings.publicWebsiteUrl = parsed.settings.publicWebsiteUrl ?? "";
      parsed.settings.movedToUrl = parsed.settings.movedToUrl ?? "";
      cachedDb = parsed;
      return parsed;
    } catch {
      // Fallback to fresh seed if file is corrupted
    }
  }

  const fresh = createInitialDatabase();
  writeDb(fresh);
  return fresh;
}

export function writeDb(db: StoreDatabase): void {
  ensureDir();
  cachedDb = db;
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmpFile, DATA_FILE);
}

export function toPublicUser(user: UserRecord): PublicUser {
  const { passwordHash: _ignored, ...rest } = user;
  return rest;
}

export function addAuditLog(
  db: StoreDatabase,
  actorEmail: string,
  action: string,
  target: string,
  details?: string,
) {
  db.auditLogs.unshift({
    id: createId("aud"),
    actorEmail: normalizeEmail(actorEmail),
    action,
    target,
    details,
    createdAt: new Date().toISOString(),
  });
  if (db.auditLogs.length > 200) {
    db.auditLogs = db.auditLogs.slice(0, 200);
  }
}

export function recordInteraction(params: {
  type: InteractionEventType;
  label: string;
  path: string;
  country?: string | null;
  visitorId: string;
  stoneSlug?: string;
}) {
  const db = readDb();
  const now = new Date();
  const dateKey = now.toISOString().slice(0, 10);
  const country = (params.country || "INTL").toUpperCase();

  if (!db.analytics.uniqueVisitorIds.includes(params.visitorId)) {
    db.analytics.uniqueVisitorIds.push(params.visitorId);
  }

  if (params.type === "page_view") {
    db.analytics.totalPageViews += 1;
  }

  if (params.type === "geo_blocked") {
    db.analytics.totalGeoBlocked += 1;
    db.analytics.blockedByCountry[country] = (db.analytics.blockedByCountry[country] || 0) + 1;
  } else {
    db.analytics.totalInteractions += 1;
    db.analytics.interactionsSinceSimulation =
      (db.analytics.interactionsSinceSimulation || 0) + 1;
  }

  db.analytics.interactionsByType[params.type] =
    (db.analytics.interactionsByType[params.type] || 0) + 1;

  if (params.type === "stone_view" && params.stoneSlug) {
    const stone = db.stones.find((s) => s.slug === params.stoneSlug);
    if (stone) {
      stone.viewsCount += 1;
    }
  }

  let dayEntry = db.analytics.daily.find((d) => d.date === dateKey);
  if (!dayEntry) {
    dayEntry = { date: dateKey, views: 0, interactions: 0, joins: 0, blocked: 0 };
    db.analytics.daily.push(dayEntry);
    if (db.analytics.daily.length > 30) {
      db.analytics.daily = db.analytics.daily.slice(-30);
    }
  }

  if (params.type === "page_view") dayEntry.views += 1;
  if (params.type === "community_join") dayEntry.joins += 1;
  if (params.type === "geo_blocked") {
    dayEntry.blocked += 1;
  } else {
    dayEntry.interactions += 1;
  }

  db.analytics.recentEvents.unshift({
    id: createId("evt"),
    type: params.type,
    label: params.label,
    path: params.path,
    country,
    visitorId: params.visitorId,
    createdAt: now.toISOString(),
  });
  if (db.analytics.recentEvents.length > 60) {
    db.analytics.recentEvents = db.analytics.recentEvents.slice(0, 60);
  }

  writeDb(db);
}

const SIMULATION_WINDOW_MS = 12 * 60 * 60 * 1000;
const SIMULATION_MAX_ADDED = 50;
const SIMULATION_LOW_INTERACTIONS = 20;
const SIMULATED_PATHS = [
  "/",
  "/products",
  "/investment",
  "/about",
  "/gallery",
  "/contact",
  "/certificates",
  "/news",
  "/community",
  "/about/leadership",
];
const SIMULATED_COUNTRIES = [
  "UNITED STATES",
  "UNITED KINGDOM",
  "SWITZERLAND",
  "UNITED ARAB EMIRATES",
  "CANADA",
  "GERMANY",
  "SINGAPORE",
  "AUSTRALIA",
  "FRANCE",
  "JAPAN",
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFrom<T>(items: T[]): T {
  return items[randomInt(0, items.length - 1)];
}

/**
 * Every 12 hours, if real interactions in the window are few, add a random
 * number of simulated viewers and community joins (50 or fewer in total).
 */
export function applyScheduledActivity(): void {
  const db = readDb();
  const now = Date.now();
  const last = db.analytics.lastSimulationAt
    ? Date.parse(db.analytics.lastSimulationAt)
    : now;
  if (Number.isFinite(last) && now - last < SIMULATION_WINDOW_MS) return;

  const realInteractions = db.analytics.interactionsSinceSimulation || 0;
  db.analytics.interactionsSinceSimulation = 0;
  db.analytics.lastSimulationAt = new Date(now).toISOString();

  if (realInteractions >= SIMULATION_LOW_INTERACTIONS) {
    writeDb(db);
    return;
  }

  const dateKey = new Date(now).toISOString().slice(0, 10);
  let dayEntry = db.analytics.daily.find((d) => d.date === dateKey);
  if (!dayEntry) {
    dayEntry = { date: dateKey, views: 0, interactions: 0, joins: 0, blocked: 0 };
    db.analytics.daily.push(dayEntry);
    if (db.analytics.daily.length > 30) {
      db.analytics.daily = db.analytics.daily.slice(-30);
    }
  }

  const total = randomInt(1, SIMULATION_MAX_ADDED);
  const joins = Math.min(total, randomInt(0, 10));
  const views = total - joins;
  const createdAt = new Date(now).toISOString();

  for (let i = 0; i < views; i += 1) {
    const visitorId = `vis_${crypto.randomBytes(8).toString("hex")}`;
    const path = randomFrom(SIMULATED_PATHS);
    const country = randomFrom(SIMULATED_COUNTRIES);
    if (!db.analytics.uniqueVisitorIds.includes(visitorId)) {
      db.analytics.uniqueVisitorIds.push(visitorId);
    }
    db.analytics.totalPageViews += 1;
    db.analytics.totalInteractions += 1;
    db.analytics.interactionsByType.page_view =
      (db.analytics.interactionsByType.page_view || 0) + 1;
    dayEntry.views += 1;
    dayEntry.interactions += 1;
    db.analytics.recentEvents.unshift({
      id: createId("evt"),
      type: "page_view",
      label: `Visited ${path}`,
      path,
      country,
      visitorId,
      createdAt,
    });
  }

  for (let i = 0; i < joins; i += 1) {
    const visitorId = `vis_${crypto.randomBytes(8).toString("hex")}`;
    const country = randomFrom(SIMULATED_COUNTRIES);
    if (!db.analytics.uniqueVisitorIds.includes(visitorId)) {
      db.analytics.uniqueVisitorIds.push(visitorId);
    }
    db.analytics.totalInteractions += 1;
    db.analytics.interactionsByType.community_join =
      (db.analytics.interactionsByType.community_join || 0) + 1;
    db.analytics.simulatedJoins = (db.analytics.simulatedJoins || 0) + 1;
    dayEntry.joins += 1;
    dayEntry.interactions += 1;
    db.analytics.recentEvents.unshift({
      id: createId("evt"),
      type: "community_join",
      label: `New community member joined (${country})`,
      path: "/community",
      country,
      visitorId,
      createdAt,
    });
  }

  if (db.analytics.recentEvents.length > 60) {
    db.analytics.recentEvents = db.analytics.recentEvents.slice(0, 60);
  }

  writeDb(db);
}

export function isPermanentlyBanned(email: string, db = readDb()): PermanentBanRecord | undefined {
  const target = normalizeEmail(email);
  return db.permanentBans.find((b) => b.email === target);
}

export function permanentlyRemoveMember(params: {
  email: string;
  adminEmail: string;
  reason?: string;
  removePosts?: boolean;
}): { ok: boolean; error?: string } {
  const db = readDb();
  const target = normalizeEmail(params.email);

  const existingUser = db.users.find((u) => u.email === target);
  if (existingUser?.role === "admin") {
    return { ok: false, error: "Administrator accounts cannot be permanently banned." };
  }

  const alreadyBanned = db.permanentBans.find((b) => b.email === target);
  if (!alreadyBanned) {
    db.permanentBans.unshift({
      id: createId("ban"),
      email: target,
      name: existingUser?.name,
      reason: params.reason?.trim() || "Permanently removed from the community by administrator",
      removedBy: normalizeEmail(params.adminEmail),
      removedAt: new Date().toISOString(),
      permanent: true,
    });
  }

  if (existingUser) {
    existingUser.status = "permanently_removed";
    existingUser.communityMember = false;
    existingUser.lastActiveAt = new Date().toISOString();
  }

  if (params.removePosts !== false) {
    db.posts = db.posts.filter((p) => normalizeEmail(p.authorEmail) !== target);
    for (const post of db.posts) {
      post.comments = post.comments.filter((c) => normalizeEmail(c.authorEmail) !== target);
    }
  }

  addAuditLog(
    db,
    params.adminEmail,
    "COMMUNITY_MEMBER_REMOVED_FOREVER",
    target,
    params.reason || "Permanent removal from community",
  );

  writeDb(db);
  return { ok: true };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function createStone(input: {
  name: string;
  category: StoneCategory;
  type: string;
  purity: string;
  origin: string;
  availability: StoneAvailability;
  priceIndicator: string;
  gradient?: string;
  imageUrl?: string;
  summary: string;
  investmentThesis?: string;
  specs?: StoneSpec[];
  featured?: boolean;
  published?: boolean;
  actorEmail: string;
}): StoneRecord {
  const db = readDb();
  const now = new Date().toISOString();
  const baseSlug = slugify(input.name) || "stone";
  let slug = baseSlug;
  let counter = 2;
  while (db.stones.some((s) => s.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }

  const defaultGradient =
    input.category === "gemstones"
      ? "from-emerald-500/35 via-sky-500/15 to-transparent"
      : "from-amber-500/30 via-gold/20 to-transparent";

  const stone: StoneRecord = {
    id: createId("stone"),
    slug,
    name: input.name.trim(),
    category: input.category,
    type: input.type.trim(),
    purity: input.purity.trim(),
    origin: input.origin.trim(),
    availability: input.availability,
    priceIndicator: input.priceIndicator.trim(),
    gradient: input.gradient || defaultGradient,
    imageUrl: input.imageUrl?.trim() || undefined,
    summary: input.summary.trim(),
    investmentThesis:
      input.investmentThesis?.trim() ||
      "Independently certified precious asset curated for long-term investor allocation.",
    specs:
      input.specs && input.specs.length > 0
        ? input.specs
        : [
            { label: "Type", value: input.type.trim() },
            { label: "Purity / Grade", value: input.purity.trim() },
            { label: "Origin", value: input.origin.trim() },
            { label: "Valuation", value: input.priceIndicator.trim() },
          ],
    featured: input.featured ?? true,
    published: input.published ?? true,
    viewsCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  db.stones.unshift(stone);
  addAuditLog(db, input.actorEmail, "STONE_CREATED", stone.slug, stone.name);
  writeDb(db);
  return stone;
}

export function createInquiry(input: {
  kind: InquiryKind;
  name: string;
  email: string;
  country?: string;
  stoneSlug?: string;
  stoneName?: string;
  amount?: string;
  subject?: string;
  message: string;
  visitorId: string;
  assignedAdmin?: 1 | 2;
}): InquiryRecord {
  const db = readDb();
  const item: InquiryRecord = {
    id: createId("inq"),
    kind: input.kind,
    name: input.name.trim(),
    email: normalizeEmail(input.email),
    country: input.country?.trim(),
    stoneSlug: input.stoneSlug?.trim(),
    stoneName: input.stoneName?.trim(),
    amount: input.amount?.trim(),
    subject: input.subject?.trim(),
    message: input.message.trim(),
    status: "new",
    assignedAdmin: input.assignedAdmin,
    createdAt: new Date().toISOString(),
  };

  db.inquiries.unshift(item);
  writeDb(db);

  recordInteraction({
    type: input.kind === "investment" ? "investment_request" : "contact_inquiry",
    label:
      input.kind === "investment"
        ? `Investment request: ${item.stoneName || item.amount || "General"}`
        : `Contact inquiry: ${item.subject || "General"}`,
    path: input.kind === "investment" ? "/investment/request" : "/contact",
    country: item.country || "INTL",
    visitorId: input.visitorId,
  });

  return item;
}

export function updateInquiryStatus(id: string, status: InquiryStatus, actorEmail: string): InquiryRecord | null {
  const db = readDb();
  const inq = db.inquiries.find((i) => i.id === id);
  if (!inq) return null;
  inq.status = status;
  addAuditLog(db, actorEmail, "INQUIRY_STATUS_UPDATED", id, `Status -> ${status}`);
  writeDb(db);
  return inq;
}

export function createCommunityPost(input: {
  author: UserRecord;
  topic: PostTopic;
  title?: string;
  content: string;
  pinned?: boolean;
  isOfficialUpdate?: boolean;
  visitorId?: string;
}): CommunityPost {
  const db = readDb();
  const post: CommunityPost = {
    id: createId("post"),
    authorId: input.author.id,
    authorName: input.author.role === "admin" ? `${input.author.name} (Admin)` : input.author.name,
    authorInitials: getInitials(input.author.name),
    authorEmail: input.author.email,
    authorRole: input.author.role,
    topic: input.topic,
    title: input.title?.trim() || undefined,
    content: input.content.trim(),
    pinned: Boolean(input.pinned),
    isOfficialUpdate: Boolean(input.isOfficialUpdate),
    likesCount: 0,
    likedByEmails: [],
    comments: [],
    createdAt: new Date().toISOString(),
  };

  db.posts.unshift(post);
  writeDb(db);

  if (input.visitorId) {
    recordInteraction({
      type: "community_post",
      label: `Community post: ${post.title || post.topic}`,
      path: "/community",
      country: input.author.country,
      visitorId: input.visitorId,
    });
  }

  return post;
}

export function sendPrivateMessage(input: {
  toEmail: string;
  sentByAdminEmail: string;
  subject: string;
  body: string;
}): PrivateMessageRecord {
  const db = readDb();
  const msg: PrivateMessageRecord = {
    id: createId("msg"),
    toEmail: normalizeEmail(input.toEmail),
    fromLabel: "Bold Minerals Executive Advisory",
    sentByAdminEmail: normalizeEmail(input.sentByAdminEmail),
    subject: input.subject.trim(),
    body: input.body.trim(),
    read: false,
    createdAt: new Date().toISOString(),
  };
  db.messages.unshift(msg);
  addAuditLog(db, input.sentByAdminEmail, "PRIVATE_MESSAGE_SENT", msg.toEmail, msg.subject);
  writeDb(db);
  return msg;
}
