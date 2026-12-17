import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

import { ProcessSteps, QuoteSection, SectionHeading, ServiceCard, serviceIcons } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { getService, siteConfig, whatsappHref } from "@/config/site";
import { siteImage } from "@/lib/images";

const hero = siteImage("wide");
const reception = siteImage("reception");

export default function HomePage() {
  const featuredProjects = siteConfig.projects.slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-deep text-deep-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div>
            <p className="text-sm font-semibold text-accent">{siteConfig.name} · Juba, South Sudan</p>
            <h1 className="mt-4 text-[clamp(2.3rem,5.5vw,3.9rem)] font-black leading-[1.04] text-deep-foreground">
              Internet, networks and IT for organizations in South Sudan
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-deep-muted">
              We install business internet and Starlink, build office networks and Wi-Fi hotspots, fit CCTV, supply and
              repair computers, and develop websites, then stay on call to support them.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact#quote">Request a quote</Link>
              </Button>
              <Button variant="inverse" size="lg" asChild className="border-deep-foreground/40 text-deep-foreground">
                <a href={whatsappHref()} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>

          <figure className="relative">
            <Image
              src={hero.src}
              alt={hero.alt}
              placeholder="blur"
              preload
              sizes="(max-width: 1024px) 100vw, 540px"
              quality={75}
              className="aspect-[4/3] w-full rounded-2xl object-cover ring-1 ring-deep-foreground/15"
            />
            <figcaption className="absolute -bottom-4 left-4 rounded-xl bg-background px-4 py-3 text-sm shadow-xl shadow-deep/30 sm:left-6">
              <span className="block font-bold text-foreground">Our office in Juba</span>
              <span className="text-muted-foreground">Walk in, call or WhatsApp {siteConfig.contact.hours.toLowerCase()}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What we install, at a glance: the capability strip under the hero. */}
      <section aria-label="Our services" className="border-b border-border">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-8 sm:grid-cols-4 sm:px-6 lg:px-8">
          {siteConfig.services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  prefetch={false}
                  className="flex items-center gap-2.5 text-sm font-semibold text-foreground hover:text-primary"
                >
                  <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                  {service.shortTitle}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            id="services-heading"
            eyebrow="What we do"
            title="One IT partner for your whole site"
            intro="From the internet connection to the computers on each desk, we plan, install and support the technology your team depends on."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.services.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-muted/60" aria-labelledby="industries-heading">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
          <div>
            <SectionHeading
              id="industries-heading"
              eyebrow="Who we serve"
              align="left"
              title="Built for the way organizations in South Sudan work"
              intro="NGOs, government offices, hotels, schools, businesses and homes each need something different. We start from your site and your users."
            />
            <Button variant="outline" asChild className="mt-8">
              <Link href="/industries">See how we help each sector</Link>
            </Button>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {siteConfig.industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries#${industry.slug}`}
                  prefetch={false}
                  className="group flex items-start justify-between gap-6 py-5"
                >
                  <span>
                    <span className="block text-lg font-extrabold text-foreground group-hover:text-primary">{industry.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">{industry.summary}</span>
                  </span>
                  <ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section aria-labelledby="projects-heading">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHeading id="projects-heading" eyebrow="Recent work" title="Projects we have delivered" />
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <li key={`${project.client}-${project.year}`} className="flex flex-col rounded-2xl border border-border bg-card p-6">
                  <p className="text-sm font-semibold text-primary">
                    {project.sector}, {project.location}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold">{project.client}</h3>
                  <p className="mt-1 text-sm font-medium text-foreground">{getService(project.service)?.title}</p>
                  <p className="mt-3 flex-1 text-sm leading-6">{project.result}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Button variant="outline" asChild>
                <Link href="/projects">View all projects</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className="bg-primary text-primary-foreground" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-accent">How we work</p>
            {/* Explicit colour: the global heading style would otherwise paint it dark on this blue section. */}
            <h2 id="process-heading" className="mt-2 text-3xl font-extrabold text-primary-foreground sm:text-4xl">
              From first message to a working installation
            </h2>
          </div>
          <ProcessSteps dark />
        </div>
      </section>

      <section aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
          <Image
            src={reception.src}
            alt={reception.alt}
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 540px"
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <div>
            <SectionHeading id="why-heading" eyebrow="Why Hotzonex" align="left" title="A local team you can hold accountable" />
            <ul className="mt-8 space-y-6">
              {siteConfig.reasons.map((reason) => (
                <li key={reason.title} className="flex gap-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
                  <div>
                    <h3 className="text-lg font-extrabold">{reason.title}</h3>
                    <p className="mt-1 text-base leading-7">{reason.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <QuoteSection title="Get a quote for your office, compound or home" />
    </>
  );
}
