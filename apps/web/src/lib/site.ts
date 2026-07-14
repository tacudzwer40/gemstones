export const site = {
  name: "Aurelia",
  fullName: "Aurelia Gold & Diamonds",
  tagline: "Investing in Zimbabwe's Rarest Assets",
  description:
    "Aurelia is a Zimbabwe-based raw gold and diamond investment house connecting clients with ethically sourced precious assets from Mutare and beyond.",
  url: "https://aurelia-invest.example",
  email: "",
  address: "Mutare, Zimbabwe",
} as const;

export type NavChild = { title: string; href: string; description?: string };
export type NavItem = { title: string; href: string; children?: NavChild[] };

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  {
    title: "Company",
    href: "/about",
    children: [
      { title: "About Us", href: "/about", description: "Who we are and what we stand for" },
      { title: "Our Story", href: "/about/story", description: "From a single mine to a global house" },
      { title: "Mission", href: "/about/mission", description: "The purpose that drives us" },
      { title: "Vision", href: "/about/vision", description: "Where we are heading" },
      { title: "Leadership", href: "/about/leadership", description: "The people behind Aurelia" },
      { title: "Our Mines", href: "/mines", description: "Ethically operated gold & diamond mines" },
    ],
  },
  {
    title: "Products",
    href: "/products",
    children: [
      { title: "All Products", href: "/products", description: "Browse the full catalogue" },
      { title: "Gold", href: "/products?category=gold", description: "Raw gold bars, melted gold, and gold ore" },
      { title: "Diamonds", href: "/products?category=gemstones", description: "Zimbabwean diamonds" },
      { title: "Certificates", href: "/certificates", description: "Assay & authenticity certificates" },
    ],
  },
  {
    title: "Invest",
    href: "/investment/request",
    children: [
      { title: "Request Investment", href: "/investment/request", description: "Start your investment journey" },
    ],
  },
  {
    title: "Community",
    href: "/community",
  },
  { title: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: NavChild[] }[] = [
  {
    heading: "Company",
    links: [
      { title: "About Us", href: "/about" },
      { title: "Our Story", href: "/about/story" },
      { title: "Leadership", href: "/about/leadership" },
      { title: "Our Mines", href: "/mines" },
    ],
  },
  {
    heading: "Marketplace",
    links: [
      { title: "Gold", href: "/products?category=gold" },
      { title: "Diamonds", href: "/products?category=gemstones" },
      { title: "Certificates", href: "/certificates" },
      { title: "Licenses", href: "/licenses" },
      { title: "Gallery", href: "/gallery" },
    ],
  },
  {
    heading: "Invest",
    links: [
      { title: "Request Investment", href: "/investment/request" },
    ],
  },
  {
    heading: "Community",
    links: [
      { title: "Join Community", href: "/community" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Contact", href: "/contact" },
    ],
  },
];
