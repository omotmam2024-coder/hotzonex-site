import { cn } from "@/lib/utils";

/**
 * The Hotzonex IT Solutions logo: the H mark (public/brand/hotzonex-mark.svg) beside
 * the name. `tone` sets the text colour for light or dark backgrounds.
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {/* The name beside it labels the logo, so the mark itself is decorative. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- a 600-byte SVG needs no image optimisation */}
      <img src="/brand/hotzonex-mark.svg" alt="" width={40} height={40} className="h-10 w-10 shrink-0" />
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
