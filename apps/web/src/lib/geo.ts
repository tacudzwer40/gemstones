/**
 * Geo-restriction utilities.
 * Requirement: Website is available worldwide EXCEPT African countries.
 */

export const AFRICAN_COUNTRIES: Record<string, string> = {
  DZ: "Algeria",
  AO: "Angola",
  BJ: "Benin",
  BW: "Botswana",
  BF: "Burkina Faso",
  BI: "Burundi",
  CV: "Cabo Verde",
  CM: "Cameroon",
  CF: "Central African Republic",
  TD: "Chad",
  KM: "Comoros",
  CG: "Congo",
  CD: "Democratic Republic of the Congo",
  CI: "Cote d'Ivoire",
  DJ: "Djibouti",
  EG: "Egypt",
  GQ: "Equatorial Guinea",
  ER: "Eritrea",
  SZ: "Eswatini",
  ET: "Ethiopia",
  GA: "Gabon",
  GM: "Gambia",
  GH: "Ghana",
  GN: "Guinea",
  GW: "Guinea-Bissau",
  KE: "Kenya",
  LS: "Lesotho",
  LR: "Liberia",
  LY: "Libya",
  MG: "Madagascar",
  MW: "Malawi",
  ML: "Mali",
  MR: "Mauritania",
  MU: "Mauritius",
  MA: "Morocco",
  MZ: "Mozambique",
  NA: "Namibia",
  NE: "Niger",
  NG: "Nigeria",
  RW: "Rwanda",
  ST: "Sao Tome and Principe",
  SN: "Senegal",
  SC: "Seychelles",
  SL: "Sierra Leone",
  SO: "Somalia",
  ZA: "South Africa",
  SS: "South Sudan",
  SD: "Sudan",
  TZ: "Tanzania",
  TG: "Togo",
  TN: "Tunisia",
  UG: "Uganda",
  ZM: "Zambia",
  ZW: "Zimbabwe",
  // African territories commonly tagged separately in GeoIP databases
  RE: "Reunion",
  YT: "Mayotte",
  EH: "Western Sahara",
  SH: "Saint Helena",
};

export const AFRICAN_COUNTRY_CODES = new Set(Object.keys(AFRICAN_COUNTRIES));

const AFRICAN_COUNTRY_NAME_ALIASES = new Set([
  ...Object.values(AFRICAN_COUNTRIES).map((name) => name.toLowerCase()),
  "cape verde",
  "ivory coast",
  "cote d'ivoire",
  "côte d'ivoire",
  "swaziland",
  "dr congo",
  "drc",
  "republic of the congo",
  "congo-brazzaville",
  "congo-kinshasa",
  "sao tome",
  "são tomé and príncipe",
  "réunion",
]);

export function isAfricanCountryCode(code?: string | null): boolean {
  if (!code) return false;
  const normalized = code.trim().toUpperCase();
  if (!normalized || normalized === "XX" || normalized === "T1") return false;
  return AFRICAN_COUNTRY_CODES.has(normalized);
}

export function isAfricanCountryInput(input?: string | null): boolean {
  if (!input) return false;
  const trimmed = input.trim();
  if (trimmed.length === 2 && isAfricanCountryCode(trimmed)) {
    return true;
  }
  const lower = trimmed.toLowerCase();
  return AFRICAN_COUNTRY_NAME_ALIASES.has(lower);
}

export function getCountryName(code?: string | null): string | null {
  if (!code) return null;
  const upper = code.trim().toUpperCase();
  return AFRICAN_COUNTRIES[upper] ?? upper;
}

/**
 * Extracts visitor ISO 3166-1 alpha-2 country code from standard CDN / proxy headers.
 */
export function getCountryFromHeaders(headers: Headers): string | null {
  const candidates = [
    headers.get("cf-ipcountry"),
    headers.get("x-vercel-ip-country"),
    headers.get("cloudfront-viewer-country"),
    headers.get("x-country-code"),
    headers.get("x-geo-country"),
  ];

  for (const val of candidates) {
    if (val && /^[a-zA-Z]{2}$/.test(val.trim())) {
      const upper = val.trim().toUpperCase();
      if (upper !== "XX") return upper;
    }
  }
  return null;
}
