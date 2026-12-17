"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/**
 * Counts WhatsApp and phone clicks anywhere on the site as Web Analytics events, so
 * leads that skip the quote form are measured too. One listener instead of making
 * every link a client component.
 */
export function LeadTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page: window.location.pathname });
      else if (href.startsWith("tel:")) track("call_click", { page: window.location.pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
