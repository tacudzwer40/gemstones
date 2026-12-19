import { cn } from "@/lib/utils";

const TYPE_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  Diamond: { src: "/diamond.png", alt: "Certified Diamond" },
  "Raw Diamond": { src: "/raw-diamond.jpg", alt: "Raw Diamond" },
  "Industrial Diamond": { src: "/industrial-diamond.jpg", alt: "Industrial Diamond" },
  "Gold Bar": { src: "/raw-gold.jpg", alt: "Gold Bar" },
  "Gold Nugget": { src: "/meltedgold.jpg", alt: "Natural Gold Nugget" },
  "Gold Dust": { src: "/refined.jpg", alt: "Refined Gold Dust" },
  "Melted Gold": { src: "/meltedgold.jpg", alt: "Melted Gold" },
  "Raw Gold": { src: "/raw-gold.jpg", alt: "Raw Gold" },
};

const FACET_PALETTE: Record<
  string,
  { outer: string; mid: string; core: string; highlight: string }
> = {
  Emerald: {
    outer: "#047857",
    mid: "#10b981",
    core: "#6ee7b7",
    highlight: "#d1fae5",
  },
  Ruby: {
    outer: "#881337",
    mid: "#e11d48",
    core: "#fb7185",
    highlight: "#ffe4e6",
  },
  Sapphire: {
    outer: "#1e3a8a",
    mid: "#2563eb",
    core: "#60a5fa",
    highlight: "#dbeafe",
  },
  Tanzanite: {
    outer: "#4c1d95",
    mid: "#7c3aed",
    core: "#a78bfa",
    highlight: "#ede9fe",
  },
  DefaultGem: {
    outer: "#0f766e",
    mid: "#14b8a6",
    core: "#5eead4",
    highlight: "#ccfbf1",
  },
};

export function StoneVisual({
  type,
  name,
  imageUrl,
  className,
}: {
  type: string;
  name: string;
  imageUrl?: string;
  className?: string;
}) {
  const mapped = TYPE_IMAGE_MAP[type];
  const resolvedSrc = imageUrl?.trim() || mapped?.src;

  if (resolvedSrc) {
    return (
      <img
        src={resolvedSrc}
        alt={mapped?.alt || name}
        className={cn(
          "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110",
          className,
        )}
      />
    );
  }

  const palette = FACET_PALETTE[type] || FACET_PALETTE.DefaultGem;

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-obsidian-800/80 p-6 transition-transform duration-700 group-hover:scale-105",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-45 blur-2xl"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${palette.mid}, transparent 68%)`,
        }}
      />
      <svg
        viewBox="0 0 200 200"
        className="relative z-10 h-4/5 w-4/5 drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)]"
        aria-label={name}
      >
        <defs>
          <linearGradient id={`gemGrad-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.highlight} stopOpacity="0.95" />
            <stop offset="45%" stopColor={palette.mid} stopOpacity="0.95" />
            <stop offset="100%" stopColor={palette.outer} stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* Octagonal / emerald-cut faceted gemstone silhouette */}
        <polygon
          points="60,24 140,24 176,60 176,140 140,176 60,176 24,140 24,60"
          fill={`url(#gemGrad-${type})`}
          stroke={palette.highlight}
          strokeOpacity="0.65"
          strokeWidth="2"
        />
        <polygon
          points="72,44 128,44 156,72 156,128 128,156 72,156 44,128 44,72"
          fill={palette.core}
          fillOpacity="0.32"
          stroke={palette.highlight}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <polygon
          points="82,66 118,66 134,82 134,118 118,134 82,134 66,118 66,82"
          fill={palette.highlight}
          fillOpacity="0.22"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        {/* Facet lines */}
        <line x1="60" y1="24" x2="72" y2="44" stroke="#fff" strokeOpacity="0.45" />
        <line x1="140" y1="24" x2="128" y2="44" stroke="#fff" strokeOpacity="0.45" />
        <line x1="176" y1="60" x2="156" y2="72" stroke="#fff" strokeOpacity="0.4" />
        <line x1="176" y1="140" x2="156" y2="128" stroke="#fff" strokeOpacity="0.35" />
        <line x1="140" y1="176" x2="128" y2="156" stroke="#fff" strokeOpacity="0.3" />
        <line x1="60" y1="176" x2="72" y2="156" stroke="#fff" strokeOpacity="0.3" />
        <line x1="24" y1="140" x2="44" y2="128" stroke="#fff" strokeOpacity="0.35" />
        <line x1="24" y1="60" x2="44" y2="72" stroke="#fff" strokeOpacity="0.45" />
      </svg>
    </div>
  );
}
