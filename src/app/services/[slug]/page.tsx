import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, CircleAlert } from "lucide-react";

import { QuoteSection, ServiceCard, serviceIcons } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { getService, siteConfig } from "@/config/site";
import { siteImage } from "@/lib/images";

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

  const Icon = serviceIcons[service.icon];
  const image = siteImage(service.image);
  const industries = siteConfig.industries.filter((industry) => industry.services.includes(service.slug));
  const projects = siteConfig.projects.filter((project) => project.service === service.slug);
  const related = siteConfig.services.filter((item) => item.slug !== service.slug).slice(0, 3);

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

      <section className="bg-deep text-deep-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-deep-muted">
              <Link href="/services" className="font-semibold text-accent hover:underline">
                Services
              </Link>{" "}
              / {service.shortTitle}
            </nav>
            <span className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h1 className="mt-5 text-4xl font-black text-deep-foreground sm:text-5xl">{service.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-deep-muted">{service.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" size="lg" asChild>
                <a href="#quote">Request a quote</a>
              </Button>
              {service.externalLink && (
                <Button variant="inverse" size="lg" asChild className="border-deep-foreground/40 text-deep-foreground">
                  <a href={service.externalLink.href}>{service.externalLink.label}</a>
                </Button>
              )}
            </div>
          </div>
          <Image
            src={image.src}
            alt={image.alt}
            placeholder="blur"
            preload
            sizes="(max-width: 1024px) 100vw, 460px"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Sound familiar?</h2>
          <ul className="mt-6 space-y-4">
            {service.problems.map((problem) => (
              <li key={problem} className="flex gap-3 text-base leading-7">
                <CircleAlert className="mt-1 h-5 w-5 shrink-0 text-warning" aria-hidden />
                <span className="text-muted-foreground">{problem}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-2xl font-extrabold sm:text-3xl">Who it is for</h2>
          <p className="mt-4 text-base leading-7">{service.audience}</p>
          {industries.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries#${industry.slug}`}
                    prefetch={false}
                    className="inline-block rounded-full border border-border px-3 py-1 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">What is included</h2>
          <ul className="mt-6 space-y-4">
            {service.included.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-7">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden />
                <span className="text-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-border pt-6 text-sm leading-6">
            Every job is priced for your site. After a short conversation or site visit, you receive a written quote listing
            the equipment, the work and the timeline.
          </p>
        </div>
      </section>

      {(service.faqs.length > 0 || service.note || projects.length > 0) && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={`${project.client}-${project.year}`} className="rounded-2xl bg-muted p-6">
                <p className="text-sm font-semibold text-primary">Project: {project.client}</p>
                <p className="mt-2 text-base leading-7">{project.challenge}</p>
                <p className="mt-2 text-base font-medium leading-7 text-foreground">{project.result}</p>
              </article>
            ))}
            {service.faqs.map((faq) => (
              <div key={faq.question}>
                <h2 className="text-lg font-extrabold">{faq.question}</h2>
                <p className="mt-2 text-base leading-7">{faq.answer}</p>
              </div>
            ))}
            {service.note && (
              <aside className="rounded-2xl border border-accent bg-accent/15 p-6">
                <h2 className="text-lg font-extrabold">{service.note.title}</h2>
                <p className="mt-2 text-base leading-7 text-foreground">{service.note.text}</p>
              </aside>
            )}
          </div>
        </section>
      )}

      <QuoteSection service={service} title={`Request a quote: ${service.title}`} />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-2xl font-extrabold">
          Other services
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <ServiceCard service={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
