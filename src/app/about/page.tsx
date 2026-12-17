import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { ProcessSteps, QuoteSection, SectionHeading } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { siteImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Hotzonex IT Solutions is a Juba-based IT company providing internet, networking, security, computer and software services to organizations and homes across South Sudan.",
  alternates: { canonical: "/about" },
};

const sign = siteImage("sign");
const equipment = siteImage("equipment");

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-20">
        <div>
          <p className="eyebrow">About us</p>
          <h1 className="mt-2 text-4xl font-black sm:text-5xl">Your local IT partner in Juba</h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-8">
            <p>
              {siteConfig.name} is a technology company based in Juba, South Sudan. We started by bringing affordable public
              Wi-Fi to the city, and grew into a full IT company serving offices, NGOs, institutions and homes.
            </p>
            <p>
              Today our team installs internet and Starlink, builds networks and Wi-Fi hotspot systems, fits CCTV, supplies
              and repairs computers, and develops websites and software, all from one office, with one point of contact.
            </p>
          </div>
        </div>
        <Image
          src={sign.src}
          alt={sign.alt}
          placeholder="blur"
          preload
          sizes="(max-width: 1024px) 100vw, 460px"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </section>

      <section className="bg-muted/60" aria-labelledby="values-heading">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
          <div>
            <SectionHeading
              id="values-heading"
              eyebrow="What we stand for"
              align="left"
              title="Practical technology, installed properly and supported locally"
              intro="Our mission is to give organizations and families in South Sudan dependable connectivity and IT, delivered by people they can reach."
            />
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
          <Image
            src={equipment.src}
            alt={equipment.alt}
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 540px"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading id="process-heading" eyebrow="How we work" title="A clear process from first call to handover" />
          <ProcessSteps />
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
