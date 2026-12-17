import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { phoneHref, siteConfig, whatsappHref } from "@/config/site";

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/industries", label: "Industries" },
  ...(siteConfig.projects.length > 0 ? [{ href: "/projects", label: "Projects" }] : []),
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1.2fr_0.8fr_1.1fr] lg:px-8">
        <div>
          <Link href="/" prefetch={false} aria-label={`${siteConfig.name} home`}>
            <Logo tone="light" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-deep-muted">{siteConfig.tagline}.</p>
          <Link
            href="/contact#quote"
            prefetch={false}
            className="mt-6 inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-bold text-accent-foreground hover:brightness-95"
          >
            Request a quote
          </Link>
        </div>

        <nav aria-label="Services">
          {/* Explicit colour: the global heading style would otherwise paint it dark on this dark footer. */}
          <h2 className="text-sm font-bold uppercase tracking-wide text-accent">Services</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {siteConfig.services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} prefetch={false} className="text-deep-muted hover:text-deep-foreground">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-bold uppercase tracking-wide text-accent">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className="text-deep-muted hover:text-deep-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-accent">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-deep-muted">
            <li>
              <a href={phoneHref} className="hover:text-deep-foreground">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noreferrer" className="hover:text-deep-foreground">
                WhatsApp {siteConfig.contact.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-deep-foreground">
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{siteConfig.contact.address}</li>
            <li>{siteConfig.contact.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-deep-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-deep-muted sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {siteConfig.name}. Juba, South Sudan.
        </p>
      </div>
    </footer>
  );
}
