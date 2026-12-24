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

const linkClass = "text-ink-muted hover:text-ink-foreground";

export function Footer() {
  return (
    <footer className="on-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1.2fr_0.8fr] lg:py-20">
        <div>
          <Link href="/" prefetch={false} aria-label={`${siteConfig.name} home`}>
            <Logo tone="light" />
          </Link>
          {/* The contact details lead: in Juba most people call or WhatsApp first. */}
          <ul className="mt-10 space-y-2 text-lg">
            <li>
              <a href={phoneHref} className="font-bold text-ink-foreground hover:text-copper-light">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noreferrer" className={linkClass}>
                WhatsApp
              </a>
              <span className="text-ink-muted"> · </span>
              <a href={`mailto:${siteConfig.contact.email}`} className={linkClass}>
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-6">
            {siteConfig.contact.address}
            <br />
            {siteConfig.contact.hours}
          </p>
        </div>

        <nav aria-label="Services">
          {/* The ink band sets heading colour; these stay small labels. */}
          <h2 className="text-sm font-semibold text-ink-muted">Services</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {siteConfig.services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} prefetch={false} className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-semibold text-ink-muted">Company</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-ink-line">
        <p className="wrap py-5 text-sm">
          © {new Date().getFullYear()} {siteConfig.name}, Juba, South Sudan
        </p>
      </div>
    </footer>
  );
}
