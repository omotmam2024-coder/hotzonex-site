import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

import { QuoteForm } from "@/components/quote-form";
import { phoneHref, siteConfig, whatsappHref, type Service } from "@/config/site";
import { cn } from "@/lib/utils";

/** The first sentence of a service summary, for compact lists. */
export const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

/** A section heading with an optional short introduction. */
export function SectionHeading({
  title,
  intro,
  id,
  className,
}: {
  title: string;
  intro?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-8">{intro}</p>}
    </div>
  );
}

/** The opening of an inner page: one heading, one paragraph, room for an action. */
export function PageIntro({
  title,
  intro,
  children,
  className,
}: {
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("wrap pb-12 pt-14 lg:pb-16 lg:pt-20", className)}>
      <h1 className="max-w-4xl text-[clamp(2.4rem,5.6vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9">{intro}</p>}
      {children}
    </div>
  );
}

/**
 * Services as an index: name and what it covers, read down a column, the way the
 * services wall in the office lists them. No icons, no cards.
 */
export function ServiceIndex({
  services = siteConfig.services,
  headingLevel = "h3",
  className,
}: {
  services?: Service[];
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Heading = headingLevel;
  return (
    <ul className={cn("grid gap-x-12 border-t border-foreground/80 lg:grid-cols-2", className)}>
      {services.map((service) => (
        <li key={service.slug} className="border-b border-border">
          <Link href={`/services/${service.slug}`} prefetch={false} className="group block py-6 sm:py-7">
            <Heading className="text-[1.35rem] leading-tight group-hover:text-primary sm:text-2xl">
              <span className="decoration-2 underline-offset-[0.2em] group-hover:underline">{service.title}</span>
            </Heading>
            <p className="mt-2 max-w-xl text-base leading-7">{firstSentence(service.summary)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The five steps of every job. The numbers carry the order, so they stay. */
export function ProcessSteps({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {siteConfig.process.map((step, index) => (
        <li key={step.title} className="border-t-2 border-current pt-5">
          <span className="text-sm font-semibold tabular-nums opacity-70">Step {index + 1}</span>
          <h3 className="mt-2 text-xl leading-snug">{step.title}</h3>
          <p className="mt-2 text-base leading-7">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** The closing section of most pages: the quote form beside the direct contact options. */
export function QuoteSection({ service, title = "Tell us about your project" }: { service?: Service; title?: string }) {
  return (
    <section id="quote" className="scroll-mt-24 bg-muted" aria-labelledby="quote-heading">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
        <div>
          <h2 id="quote-heading" className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08]">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8">
            Send the form and we will contact you to discuss the site, then send a written quote. Rather talk? Call or
            WhatsApp.
          </p>
          <ul className="mt-10 space-y-5">
            <li>
              <a href={phoneHref} className="group flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                <span className="text-2xl font-bold text-foreground group-hover:text-primary">{siteConfig.contact.phone}</span>
              </a>
            </li>
            <li>
              <a href={whatsappHref(service?.title)} target="_blank" rel="noreferrer" className="group flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-whatsapp" aria-hidden />
                <span className="text-lg font-semibold text-foreground underline decoration-1 underline-offset-[0.22em] group-hover:decoration-2">
                  WhatsApp us
                </span>
              </a>
            </li>
          </ul>
          <p className="mt-8 text-base">
            {siteConfig.contact.hours}
            <br />
            {siteConfig.contact.address}
          </p>
        </div>
        <QuoteForm service={service?.slug} />
      </div>
    </section>
  );
}
