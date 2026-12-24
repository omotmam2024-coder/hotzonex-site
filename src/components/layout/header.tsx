"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { phoneHref, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects", hidden: siteConfig.projects.length === 0 },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
].filter((item) => !item.hidden);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Close the phone menu on Escape, and hand focus back to the button that opened it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const linkClass = (href: string) =>
    cn(
      "py-2 text-[0.95rem] font-medium",
      isCurrent(href) ? "text-primary" : "text-foreground hover:text-primary",
    );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${siteConfig.name} home`} onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {/* Opens on hover and on keyboard focus; the link itself goes to the full list. */}
          <div className="group relative">
            <Link
              href="/services"
              aria-current={isCurrent("/services") ? "page" : undefined}
              className={cn(linkClass("/services"), "flex items-center gap-1")}
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-[30rem] pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="grid grid-cols-2 border border-border bg-card py-2 shadow-[0_18px_40px_-18px_rgb(16_20_29/0.35)]">
                {siteConfig.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="block px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted hover:text-primary"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={phoneHref}
            className="hidden items-center gap-2 text-[0.95rem] font-semibold text-foreground hover:text-primary xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {siteConfig.contact.phone}
          </a>
          <Button asChild size="sm" className="sm:h-11 sm:px-5">
            <Link href="/contact#quote">Get a quote</Link>
          </Button>
          <Button
            ref={toggleRef}
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100svh-4.25rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav className="wrap flex flex-col py-4" aria-label="Mobile navigation">
            <Link
              href="/services"
              onClick={() => setMenuOpen(false)}
              className="py-2 text-lg font-bold text-foreground"
            >
              Services
            </Link>
            <ul className="grid grid-cols-1 gap-x-4 pb-3 sm:grid-cols-2">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-[0.95rem] text-muted-foreground hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "border-t border-border py-3 text-lg font-bold",
                  isCurrent(item.href) ? "text-primary" : "text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <a href={phoneHref} className="flex items-center gap-2 border-t border-border py-3 text-lg font-bold text-primary">
              <Phone className="h-5 w-5" aria-hidden />
              Call {siteConfig.contact.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
