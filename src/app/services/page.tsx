import type { Metadata } from "next";
import Image from "next/image";

import { ProcessSteps, QuoteSection, SectionHeading, ServiceCard } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { siteImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "IT services in Juba, South Sudan",
  description:
    "Business internet, Starlink installation, network cabling, MikroTik and Wi-Fi hotspots, CCTV, computer sales and repair, IT support and website development in Juba, South Sudan.",
  alternates: { canonical: "/services" },
};

const wall = siteImage("servicesWall");

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-20">
        <div>
          <p className="eyebrow">Services</p>
          <h1 className="mt-2 text-4xl font-black sm:text-5xl">Everything your organization needs to stay connected</h1>
          <p className="mt-5 max-w-xl text-lg leading-8">
            Eight services, one team. We plan the work with you, install it properly and support it afterwards, whether
            it is one office or a compound with several buildings.
          </p>
        </div>
        <Image
          src={wall.src}
          alt={wall.alt}
          placeholder="blur"
          preload
          sizes="(max-width: 1024px) 100vw, 460px"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24" aria-label="All services">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.services.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading id="process-heading" eyebrow="How we work" title="Every project follows the same clear steps" />
          <ProcessSteps />
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
