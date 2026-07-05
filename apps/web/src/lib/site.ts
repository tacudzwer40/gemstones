export const site = {
  name: "Aurelia",
  fullName: "Aurelia Gold & Gemstones",
  tagline: "Investing in the Earth's Rarest Assets",
  description:
    "Aurelia is an international gold and gemstone investment house connecting global investors with ethically sourced precious metals and certified gemstones.",
  url: "https://aurelia-invest.example",
  email: "invest@aurelia.example",
  phone: "+20 100 000 0000",
  whatsapp: "+20 100 000 0000",
  telegram: "@aurelia_invest",
  address: "The Nile Tower, 21 Corniche El Nil, Cairo, Egypt",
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
      { title: "Our Mines", href: "/mines", description: "Ethically operated gold & gemstone mines" },
    ],
  },
  {
    title: "Products",
    href: "/products",
    children: [
      { title: "All Products", href: "/products", description: "Browse the full catalogue" },
      { title: "Gold", href: "/products?category=gold", description: "Bars, nuggets, dust & raw gold" },
      { title: "Gemstones", href: "/products?category=gemstones", description: "Diamonds, ruby, emerald & more" },
      { title: "Certificates", href: "/certificates", description: "Assay & authenticity certificates" },
    ],
  },
  {
    title: "Invest",
    href: "/investment",
    children: [
      { title: "Opportunities", href: "/investment", description: "Curated investment packages" },
      { title: "Investor Relations", href: "/investor-relations", description: "Reports & governance" },
      { title: "Request Investment", href: "/investment/request", description: "Start your investment journey" },
    ],
  },
  {
    title: "Insights",
    href: "/news",
    children: [
      { title: "News", href: "/news", description: "Market updates & announcements" },
      { title: "Community", href: "/community", description: "Join the investor community" },
      { title: "Gallery", href: "/gallery", description: "A visual tour of our assets" },
      { title: "FAQs", href: "/faqs", description: "Answers to common questions" },
    ],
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
      { title: "Investor Relations", href: "/investor-relations" },
    ],
  },
  {
    heading: "Marketplace",
    links: [
      { title: "Gold", href: "/products?category=gold" },
      { title: "Gemstones", href: "/products?category=gemstones" },
      { title: "Certificates", href: "/certificates" },
      { title: "Licenses", href: "/licenses" },
      { title: "Gallery", href: "/gallery" },
    ],
  },
  {
    heading: "Invest",
    links: [
      { title: "Opportunities", href: "/investment" },
      { title: "Request Investment", href: "/investment/request" },
      { title: "Community", href: "/community" },
      { title: "News", href: "/news" },
      { title: "FAQs", href: "/faqs" },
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
