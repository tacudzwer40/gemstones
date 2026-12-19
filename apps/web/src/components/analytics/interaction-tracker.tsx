"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function InteractionTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string>("");

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/restricted")) {
      return;
    }

    const key = pathname;
    if (lastTrackedRef.current === key) return;
    lastTrackedRef.current = key;

    const isStoneDetail = pathname.startsWith("/products/") && pathname !== "/products/";
    const stoneSlug = isStoneDetail ? pathname.replace("/products/", "").split("/")[0] : undefined;

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: isStoneDetail ? "stone_view" : "page_view",
        path: pathname,
        label: isStoneDetail ? `Viewed stone: ${stoneSlug}` : `Visited ${pathname}`,
        stoneSlug,
      }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}
