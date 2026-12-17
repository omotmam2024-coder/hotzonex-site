"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";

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
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (href: string) =>
    cn(
      "py-1 text-sm font-semibold",
      isCurrent(href) ? "text-primary" : "text-foreground/80 hover:text-primary",
    );

  return (
    <header className="sticky top-0 z-40 bg-background/95 shadow-[0_1px_0_var(--border)] backdrop-blur">
      {/* Contact strip: organizations often want a number before anything else. */}
      <div className="hidden bg-deep text-deep-muted md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5 text-deep-muted">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {siteConfig.contact.address} · {siteConfig.contact.hours}
          </p>
          <div className="flex items-center gap-5">
            <a href={phoneHref} className="flex items-center gap-1.5 hover:text-deep-foreground">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-1.5 hover:text-deep-foreground">
              <Mail className="h-3.5 w-3.5" aria-hidden />
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {/* Opens on hover and on keyboard focus; the link itself goes to the full list. */}
          <div className="group relative">
            <Link href="/services" className={cn(linkClass("/services"), "flex items-center gap-1")}>
              Services
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 pt-4 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-card p-3 shadow-xl shadow-deep/10">
                {siteConfig.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-muted hover:text-primary"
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

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="sm:h-11 sm:px-5">
            <Link href="/contact#quote">
              Get a quote
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6" aria-label="Mobile navigation">
            <p className="pt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Services</p>
            <ul className="grid grid-cols-1 gap-x-4 py-2 sm:grid-cols-2">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-foreground"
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
                  "border-t border-border py-3 text-base font-semibold",
                  isCurrent(item.href) ? "text-primary" : "text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}

            <Button asChild size="lg" className="mt-3 w-full">
              <Link href="/contact#quote" onClick={() => setMenuOpen(false)}>
                Request a quote
              </Link>
            </Button>
            <a href={phoneHref} className="mt-3 py-2 text-center text-sm font-semibold text-primary">
              Call {siteConfig.contact.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
