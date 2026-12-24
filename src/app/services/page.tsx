import type { Metadata } from "next";
import Image from "next/image";

import { ProcessSteps, QuoteSection, ServiceIndex } from "@/components/sections";
import { siteImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "IT services in Juba, South Sudan",
  description:
    "Business internet, Starlink installation, network cabling, MikroTik and Wi-Fi hotspots, CCTV, IT support and website development in Juba, South Sudan.",
  alternates: { canonical: "/services" },
};

const wall = siteImage("workstations");

export default function ServicesPage() {
  return (
    <>
      <section className="grid lg:grid-cols-12" aria-labelledby="services-heading">
        <div className="lg:col-span-7">
          <div className="wrap pb-12 pt-14 lg:pb-16 lg:pt-20 lg:pr-12">
            <h1 id="services-heading" className="text-[clamp(2.4rem,5.6vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
              Everything your organization needs to stay connected
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9">
              One team, from the connection to the software. We plan the work with you, install it properly and support it
              afterwards, whether it is one office or a compound with several buildings.
            </p>
          </div>
        </div>
        <Image
          src={wall.src}
          alt={wall.alt}
          placeholder="blur"
          preload
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="aspect-[16/10] h-full w-full object-cover lg:col-span-5 lg:aspect-auto"
        />
      </section>

      <section className="wrap pb-20 pt-12 lg:pb-28 lg:pt-16" aria-labelledby="all-services-heading">
        <h2 id="all-services-heading" className="sr-only">
          All services
        </h2>
        <ServiceIndex />
      </section>

      <section className="on-ink" aria-labelledby="process-heading">
        <div className="wrap py-20 lg:py-28">
          <h2 id="process-heading" className="max-w-3xl text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04] tracking-[-0.02em]">
            Every project follows the same clear steps
          </h2>
          <ProcessSteps className="mt-14 text-ink-foreground" />
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
