import type { Metadata } from "next";
import Image from "next/image";

import { ProcessSteps, QuoteSection, SectionHeading } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { siteImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Hotzonex IT Solutions is a Juba-based IT company providing internet, networking, security, IT support and software services to organizations and homes across South Sudan.",
  alternates: { canonical: "/about" },
};

const sign = siteImage("sign");
const equipment = siteImage("equipment");

export default function AboutPage() {
  return (
    <>
      <section className="grid lg:grid-cols-12" aria-labelledby="about-heading">
        <div className="lg:col-span-7">
          <div className="wrap pb-12 pt-14 lg:pb-20 lg:pr-12 lg:pt-20">
            <h1 id="about-heading" className="text-[clamp(2.4rem,5.6vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
              Your local IT partner in Juba
            </h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 sm:text-xl sm:leading-9">
              <p>
                {siteConfig.name} is a technology company based in Juba, South Sudan. We started by bringing affordable public
                Wi-Fi to the city, and grew into a full IT company serving offices, NGOs, institutions and homes.
              </p>
              <p>
                Today our team installs internet and Starlink, builds networks and Wi-Fi hotspot systems, fits CCTV, provides
                IT support, and develops websites and software, all from one office, with one point of contact.
              </p>
            </div>
          </div>
        </div>
        <Image
          src={sign.src}
          alt={sign.alt}
          placeholder="blur"
          preload
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="aspect-[4/3] h-full w-full object-cover lg:col-span-5 lg:aspect-auto"
        />
      </section>

      <section className="bg-muted" aria-labelledby="values-heading">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading
              id="values-heading"
              title="Practical technology, installed properly and supported locally"
              intro="Our mission is to give organizations and families in South Sudan dependable connectivity and IT, delivered by people they can reach."
            />
            <Image
              src={equipment.src}
              alt={equipment.alt}
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 480px"
              className="mt-10 aspect-[3/2] w-full object-cover"
            />
          </div>
          <dl className="border-t border-foreground/80 lg:col-span-6 lg:col-start-7">
            {siteConfig.reasons.map((reason) => (
              <div key={reason.title} className="border-b border-border py-7">
                <dt className="text-2xl font-bold text-foreground">{reason.title}</dt>
                <dd className="mt-2 text-lg leading-8 text-muted-foreground">{reason.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-ink" aria-labelledby="process-heading">
        <div className="wrap py-20 lg:py-28">
          <h2 id="process-heading" className="max-w-3xl text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04] tracking-[-0.02em]">
            A clear process from first call to handover
          </h2>
          <ProcessSteps className="mt-14 text-ink-foreground" />
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
