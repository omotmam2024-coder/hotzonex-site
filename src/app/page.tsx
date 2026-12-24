import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

import { ProcessSteps, QuoteSection, SectionHeading, ServiceIndex } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { getService, phoneHref, siteConfig, whatsappHref } from "@/config/site";
import { siteImage } from "@/lib/images";

const office = siteImage("wide");
const sign = siteImage("sign");
const cabling = siteImage("cabling");

const starlink = getService("starlink-installation-activation");

/** What every written quote sets out, as stated on the service pages and in the FAQ. */
const quoteParts = [
  { label: "Equipment", text: "Every item we supply or install, listed by name." },
  { label: "Work", text: "What our technicians install, configure and test on your site." },
  { label: "Timeline", text: "When the work starts and when it is handed over." },
  { label: "Price and payment", text: "The total, the payment terms and any deposit." },
];

export default function HomePage() {
  const featuredProjects = siteConfig.projects.slice(0, 3);

  return (
    <>
      {/* The opening: the office doorway, with the name running up the frame. */}
      <section className="on-ink overflow-hidden" aria-labelledby="home-heading">
        <div className="wrap grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-8 pb-6 pt-10 sm:gap-x-6 lg:grid-cols-[auto_minmax(0,0.95fr)_minmax(0,1.6fr)] lg:gap-x-10 lg:pb-8 lg:pt-14">
          <div className="col-span-2 self-end lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:pb-4">
            <h1 id="home-heading" className="text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Internet, networks and IT for organizations in South Sudan
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8">
              We install business internet and Starlink, office networks, Wi-Fi hotspots and CCTV, build websites, and stay
              on call afterwards.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="light" size="lg" asChild>
                <Link href="/contact#quote">Request a quote</Link>
              </Button>
              <Button variant="inverse" size="lg" asChild>
                <a href={whatsappHref()} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>

          {/* The name on the door frame. Decorative: the logo and heading already say it. */}
          <p
            aria-hidden
            className="row-start-2 self-end text-[clamp(3.4rem,9.5vw,9.5rem)] font-extrabold leading-[0.8] tracking-[-0.03em] text-ink-foreground [writing-mode:vertical-rl] rotate-180 lg:row-start-1"
          >
            Hotzonex
          </p>

          <figure className="row-start-2 min-w-0 lg:col-start-3 lg:row-start-1">
            <Image
              src={office.src}
              alt={office.alt}
              placeholder="blur"
              preload
              sizes="(max-width: 1024px) 85vw, 760px"
              quality={78}
              className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[3/2.15]"
            />
          </figure>

          {/* The sill: where we are, when we are open, and the two quickest ways in. */}
          <div className="col-span-2 flex flex-col gap-3 border-t border-ink-line pt-5 text-[0.95rem] sm:flex-row sm:items-center sm:justify-between lg:col-span-2 lg:col-start-2">
            <p>
              <span className="font-semibold text-ink-foreground">Our office in {siteConfig.contact.address}</span>
              <span className="text-ink-muted"> · Open {siteConfig.contact.hours.toLowerCase()}</span>
            </p>
            <a href={phoneHref} className="flex items-center gap-2 font-semibold text-ink-foreground hover:text-copper-light">
              <Phone className="h-4 w-4" aria-hidden />
              Call {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Proof: a real office you can walk into, and the people behind it. */}
      <section aria-labelledby="office-heading">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:gap-0 lg:py-28">
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <Image
              src={sign.src}
              alt={sign.alt}
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          {/* The heading reaches back over the photo's edge on wide screens. */}
          <div className="lg:relative lg:z-10 lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <h2
              id="office-heading"
              className="text-[clamp(2.2rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] lg:-ml-28 lg:bg-background lg:py-6 lg:pl-8"
            >
              A local team you can hold accountable
            </h2>
            <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:pl-8">
              {siteConfig.reasons.map((reason) => (
                <div key={reason.title}>
                  <dt className="text-lg font-bold text-foreground">{reason.title}</dt>
                  <dd className="mt-1.5 text-base leading-7 text-muted-foreground">{reason.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* The services, read like the wall in the office. */}
      <section className="bg-muted" aria-labelledby="services-heading">
        <div className="wrap py-20 lg:py-28">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="services-heading"
              title="What we install and support"
              intro="From the connection to the network in every room. We plan the work, install it and support it afterwards."
            />
            <Link href="/services" prefetch={false} className="text-link shrink-0 text-lg">
              All services
            </Link>
          </div>
          <ServiceIndex className="mt-12" />
        </div>
      </section>

      {/* The detail that explains the difference: a tidy, documented rack. */}
      <section aria-labelledby="cabling-heading">
        <div className="wrap pt-20 lg:pt-28">
          <figure>
            <Image
              src={cabling.src}
              alt={cabling.alt}
              placeholder="blur"
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="aspect-[4/3] w-full object-cover object-[60%_45%] sm:aspect-[21/9]"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">Illustration, not a Hotzonex site.</figcaption>
          </figure>
          <div className="grid gap-6 pb-20 pt-10 lg:grid-cols-12 lg:pb-28">
            <h2 id="cabling-heading" className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04] tracking-[-0.02em] lg:col-span-7">
              Every cable labelled. Every port written down.
            </h2>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-8">
                We test, label and document each network we install, so the next person to open the rack knows how it fits
                together. That includes us, when you call for support.
              </p>
              <Link href="/services/network-installation-cabling" prefetch={false} className="text-link mt-5 inline-block text-lg">
                Network installation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* One service, two outcomes: a kit on the roof, or an installation. */}
      {starlink && (
        <section className="bg-muted" aria-labelledby="starlink-heading">
          <div className="wrap py-20 lg:py-28">
            <SectionHeading
              id="starlink-heading"
              title="Starlink that reaches every building"
              intro="A dish on the roof is only half the job. The other half is getting the connection to the people who need it."
            />
            <div className="mt-12 grid md:grid-cols-2">
              <div className="pb-8 md:pr-10">
                <h3 className="text-xl">Often, before we arrive</h3>
                <ul className="mt-5 space-y-4">
                  {starlink.problems.map((problem) => (
                    <li key={problem} className="text-lg leading-8 text-muted-foreground">
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border pb-8 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <h3 className="text-xl">What our installation covers</h3>
                <ul className="mt-5 space-y-4">
                  {starlink.included.map((item) => (
                    <li key={item} className="text-lg leading-8 text-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link href={`/services/${starlink.slug}`} prefetch={false} className="text-link mt-4 inline-block text-lg">
              Starlink installation
            </Link>
          </div>
        </section>
      )}

      {/* Who we work with, names close to what each one needs. */}
      <section aria-labelledby="industries-heading">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="industries-heading"
                title="Who we work with"
                intro="A field office, a hotel and a ministry each need something different. We start from your site and your users."
              />
              <Link href="/industries" prefetch={false} className="text-link mt-6 inline-block text-lg">
                How we help each sector
              </Link>
            </div>
          </div>
          <ul className="border-t border-foreground/80 lg:col-span-7 lg:col-start-6">
            {siteConfig.industries.map((industry) => (
              <li key={industry.slug} className="border-b border-border">
                <Link href={`/industries#${industry.slug}`} prefetch={false} className="group grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <h3 className="text-xl leading-snug group-hover:text-primary">{industry.title}</h3>
                  <p className="text-base leading-7">{industry.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The change of scale: the whole job, start to finish, on the ink band. */}
      <section className="on-ink" aria-labelledby="process-heading">
        <div className="wrap py-20 lg:py-28">
          <h2 id="process-heading" className="max-w-3xl text-[clamp(2.2rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em]">
            From first message to a working installation
          </h2>
          <ProcessSteps className="mt-14 text-ink-foreground" />
        </div>
      </section>

      {/* Where the promise stops: no published prices, and what you get instead. */}
      <section aria-labelledby="quote-terms-heading">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:items-start lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading
              id="quote-terms-heading"
              title="No price list. A written quote instead."
              intro="Every site is different, so every job is priced after a short conversation or a site visit. You get the quote in writing before any work starts."
            />
            <Link href="/faq" prefetch={false} className="text-link mt-6 inline-block text-lg">
              Questions about quotes and payment
            </Link>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-card p-6 shadow-[0_24px_50px_-30px_rgb(16_20_29/0.35)] sm:p-9">
              <div className="flex items-center justify-between gap-4 border-b border-foreground pb-4">
                <span className="text-lg font-extrabold text-foreground">Quote</span>
                <span className="text-sm text-muted-foreground">{siteConfig.name}</span>
              </div>
              <dl className="divide-y divide-border">
                {quoteParts.map((part) => (
                  <div key={part.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="font-bold text-foreground">{part.label}</dt>
                    <dd className="text-muted-foreground">{part.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">Sample layout of a quote, not a real one.</figcaption>
          </figure>
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section className="border-t border-border" aria-labelledby="projects-heading">
          <div className="wrap py-20 lg:py-28">
            <SectionHeading id="projects-heading" title="Projects we have delivered" />
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <li key={`${project.client}-${project.year}`} className="border-t-2 border-foreground pt-5">
                  <p className="text-sm font-semibold text-copper">
                    {project.sector}, {project.location}
                  </p>
                  <h3 className="mt-2 text-xl">{project.client}</h3>
                  <p className="mt-1 text-sm font-medium text-foreground">{getService(project.service)?.title}</p>
                  <p className="mt-3 text-base leading-7">{project.result}</p>
                </li>
              ))}
            </ul>
            <Link href="/projects" prefetch={false} className="text-link mt-10 inline-block text-lg">
              All projects
            </Link>
          </div>
        </section>
      )}

      <QuoteSection title="Get a quote for your office, compound or home" />
    </>
  );
}
