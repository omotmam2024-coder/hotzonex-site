import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";

import { QuoteSection, ServiceIndex } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { getService, siteConfig, whatsappHref } from "@/config/site";
import { siteImage } from "@/lib/images";
import { photos } from "@/lib/photos";

export async function generateStaticParams() {
  return siteConfig.services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: `${service.title} in Juba, South Sudan`,
    description: service.summary,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const image = siteImage(service.image);
  // Generated pictures are labelled so nobody takes them for a Hotzonex job.
  const illustrative = service.image in photos;
  const industries = siteConfig.industries.filter((industry) => industry.services.includes(service.slug));
  const projects = siteConfig.projects.filter((project) => project.service === service.slug);
  const related = siteConfig.services.filter((item) => item.slug !== service.slug).slice(0, 4);

  // Tells search engines what this page offers, where and by whom.
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.shortTitle,
    areaServed: { "@type": "Country", name: "South Sudan" },
    provider: { "@type": "ProfessionalService", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="on-ink" aria-labelledby="service-heading">
        <div className="wrap grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="text-[0.95rem] text-ink-muted">
              <Link href="/services" className="font-semibold text-ink-foreground underline decoration-1 underline-offset-[0.22em] hover:decoration-2">
                Services
              </Link>
              <span aria-hidden> / </span>
              <span aria-current="page">{service.shortTitle}</span>
            </nav>
            <h1 id="service-heading" className="mt-8 text-[clamp(2.3rem,5vw,4rem)] leading-[1.03] tracking-[-0.02em]">
              {service.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8">{service.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="light" size="lg" asChild>
                <a href="#quote">Request a quote</a>
              </Button>
              {service.externalLink ? (
                <Button variant="inverse" size="lg" asChild>
                  <a href={service.externalLink.href}>{service.externalLink.label}</a>
                </Button>
              ) : (
                <Button variant="inverse" size="lg" asChild>
                  <a href={whatsappHref(service.title)} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-5 w-5" aria-hidden />
                    WhatsApp us
                  </a>
                </Button>
              )}
            </div>
          </div>
          <figure className="lg:col-span-6">
            <Image
              src={image.src}
              alt={image.alt}
              placeholder="blur"
              preload
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[4/3] w-full object-cover"
            />
            {illustrative && <figcaption className="mt-3 text-sm text-ink-muted">Illustration, not a Hotzonex site.</figcaption>}
          </figure>
        </div>
      </section>

      <section className="wrap grid gap-14 py-20 lg:grid-cols-12 lg:py-28" aria-label="About this service">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08]">Sound familiar?</h2>
          <ul className="mt-8 space-y-6">
            {service.problems.map((problem) => (
              <li key={problem} className="text-xl leading-8 text-foreground">
                {problem}
              </li>
            ))}
          </ul>
          <h2 className="mt-16 text-2xl">Who it is for</h2>
          <p className="mt-3 text-lg leading-8">{service.audience}</p>
          {industries.length > 0 && (
            <p className="mt-4 text-base leading-7">
              See also:{" "}
              {industries.map((industry, index) => (
                <span key={industry.slug}>
                  {index > 0 && ", "}
                  <Link href={`/industries#${industry.slug}`} prefetch={false} className="text-link">
                    {industry.title}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08]">What is included</h2>
          <ul className="mt-8 border-t border-foreground/80">
            {service.included.map((item) => (
              <li key={item} className="border-b border-border py-4 text-lg leading-7 text-foreground">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-lg text-base leading-7">
            Every job is priced for your site. After a short conversation or site visit, you receive a written quote listing
            the equipment, the work and the timeline.
          </p>
        </div>
      </section>

      {(service.faqs.length > 0 || service.note || projects.length > 0) && (
        <section aria-label="Questions and notes">
          <div className="wrap grid gap-12 border-t border-border pb-20 pt-14 lg:grid-cols-2 lg:gap-16 lg:pb-24">
            {projects.map((project) => (
              <article key={`${project.client}-${project.year}`}>
                <p className="text-sm font-semibold text-copper">Project: {project.client}</p>
                <p className="mt-2 text-base leading-7">{project.challenge}</p>
                <p className="mt-2 text-base font-medium leading-7 text-foreground">{project.result}</p>
              </article>
            ))}
            {service.faqs.map((faq) => (
              <div key={faq.question}>
                <h2 className="text-xl">{faq.question}</h2>
                <p className="mt-3 text-lg leading-8">{faq.answer}</p>
              </div>
            ))}
            {service.note && (
              <aside className="border-t-2 border-copper pt-5">
                <h2 className="text-xl">{service.note.title}</h2>
                <p className="mt-3 text-lg leading-8 text-foreground">{service.note.text}</p>
              </aside>
            )}
          </div>
        </section>
      )}

      <QuoteSection service={service} title={`Request a quote: ${service.title}`} />

      <section className="wrap py-20 lg:py-24" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-[clamp(1.6rem,2.8vw,2.25rem)]">
          Other services
        </h2>
        <ServiceIndex services={related} className="mt-8" />
      </section>
    </>
  );
}
