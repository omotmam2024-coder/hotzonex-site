import Link from "next/link";
import {
  ArrowRight,
  Cctv,
  Code,
  Globe,
  Headset,
  Laptop,
  MessageCircle,
  Network,
  Phone,
  Router,
  Satellite,
  type LucideIcon,
} from "lucide-react";

import { QuoteForm } from "@/components/quote-form";
import { Button } from "@/components/ui/button";
import { phoneHref, siteConfig, whatsappHref, type Service, type ServiceIcon } from "@/config/site";
import { cn } from "@/lib/utils";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  globe: Globe,
  satellite: Satellite,
  network: Network,
  router: Router,
  cctv: Cctv,
  laptop: Laptop,
  headset: Headset,
  code: Code,
};

/** Section heading with a small label above it. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-3xl font-extrabold sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-7">{intro}</p>}
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];
  return (
    <Link
      href={`/services/${service.slug}`}
      prefetch={false}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-extrabold">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6">{service.summary.split(/(?<=\.)\s/)[0]}</p>
      <span className="mt-5 flex items-center gap-1.5 text-sm font-bold text-primary">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export function ProcessSteps({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {siteConfig.process.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            "rounded-2xl p-6",
            dark ? "bg-primary-foreground/10 ring-1 ring-primary-foreground/15" : "border border-border bg-card",
          )}
        >
          <span className="font-display flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-lg font-black text-accent-foreground">
            {index + 1}
          </span>
          <h3 className={cn("mt-4 text-base font-extrabold", dark && "text-primary-foreground")}>{step.title}</h3>
          <p className={cn("mt-2 text-sm leading-6", dark && "text-primary-muted")}>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** The closing section of most pages: the quote form beside the direct contact options. */
export function QuoteSection({ service, title = "Tell us about your project" }: { service?: Service; title?: string }) {
  return (
    <section id="quote" className="scroll-mt-28 bg-muted/60" aria-labelledby="quote-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
        <div>
          <p className="eyebrow">Request a quote</p>
          <h2 id="quote-heading" className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7">
            Send the form and our team will contact you to discuss the site and prepare a written quote. Prefer to talk?
            Call or WhatsApp us directly.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <Button variant="outline" size="lg" asChild className="justify-start">
              <a href={whatsappHref(service?.title)} target="_blank" rel="noreferrer">
                <MessageCircle className="h-5 w-5 text-[#1fb65d]" aria-hidden />
                WhatsApp {siteConfig.contact.whatsapp}
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild className="justify-start">
              <a href={phoneHref}>
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                Call {siteConfig.contact.phone}
              </a>
            </Button>
          </div>
          <p className="mt-6 text-sm">{siteConfig.contact.hours} · {siteConfig.contact.address}</p>
        </div>
        <QuoteForm service={service?.slug} />
      </div>
    </section>
  );
}
