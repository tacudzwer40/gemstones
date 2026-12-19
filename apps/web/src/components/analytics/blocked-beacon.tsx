"use client";

import { useEffect, useRef } from "react";

export function BlockedBeacon({ country, path }: { country: string; path: string }) {
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    fetch("/api/analytics/blocked", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country, path }),
    }).catch(() => {});
  }, [country, path]);

  return null;
}
