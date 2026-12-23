"use client";

import { useEffect, useState } from "react";

// A static export can't know its own uptime, so the server writes
// /status.json as {"upSince": "<ISO date-time>"} and the browser reads it.
// Until that file exists, or when it can't be read, the value stays "-".
export function Uptime() {
  const [text, setText] = useState("-");

  useEffect(() => {
    let cancelled = false;
    fetch("/status.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((status: { upSince?: string } | null) => {
        const since = status?.upSince ? Date.parse(status.upSince) : NaN;
        if (cancelled || Number.isNaN(since)) return;
        const days = Math.max(0, Math.floor((Date.now() - since) / 86_400_000));
        setText(`${days} day${days === 1 ? "" : "s"}`);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return <>{text}</>;
}
