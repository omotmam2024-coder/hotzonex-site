import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { QuoteSection } from "@/components/sections";
import { getService, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Industries we serve",
  description:
    "IT and internet solutions for NGOs and UN agencies, government offices, hotels, schools, businesses and homes in Juba, South Sudan.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="eyebrow">Industries</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">The right technology for each kind of organization</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          A field office, a hotel and a ministry need different things from their internet and IT. Here is where we
          usually start for each.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <ul className="divide-y divide-border border-y border-border">
          {siteConfig.industries.map((industry) => (
            <li key={industry.slug} id={industry.slug} className="grid scroll-mt-32 gap-8 py-10 lg:grid-cols-[1fr_1fr_1fr]">
              <div>
                <h2 className="text-2xl font-extrabold">{industry.title}</h2>
                <p className="mt-3 text-base leading-7">{industry.summary}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Typical needs</h3>
                <ul className="mt-3 space-y-2">
                  {industry.needs.map((need) => (
                    <li key={need} className="flex gap-2.5 text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                      <span className="text-muted-foreground">{need}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Related services</h3>
                <ul className="mt-3 space-y-2">
                  {industry.services.map((slug) => {
                    const service = getService(slug);
                    return service ? (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          prefetch={false}
                          className="text-base font-semibold text-primary underline-offset-4 hover:underline"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <QuoteSection />
    </>
  );
}
