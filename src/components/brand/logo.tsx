import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The Hotzonex IT Solutions logo: the HX mark (the one Hotzonex Cloud uses, made by
 * `npm run brand` from img/logo.png) beside the name. `tone` sets the colours for light or
 * dark backgrounds; on dark ones the mark sits on a white tile so its blue stays readable.
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {/* The name beside it labels the logo, so the mark itself is decorative. */}
      <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center", tone === "light" && "rounded-xl bg-white")}>
        <Image src="/brand/hotzonex-mark.png" alt="" width={44} height={44} preload className={tone === "light" ? "h-9 w-9" : "h-11 w-11"} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-black uppercase tracking-tight",
            tone === "dark" ? "text-foreground" : "text-deep-foreground",
          )}
        >
          Hotzonex
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-bold uppercase tracking-[0.28em]",
            tone === "dark" ? "text-primary" : "text-accent",
          )}
        >
          IT Solutions
        </span>
      </span>
    </span>
  );
}
