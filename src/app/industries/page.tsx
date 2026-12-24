import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro, QuoteSection } from "@/components/sections";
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
      <PageIntro
        title="The right technology for each kind of organization"
        intro="A field office, a hotel and a ministry need different things from their internet and IT. Here is where we usually start for each."
      />

      <div className="wrap pb-20 lg:pb-28">
        <ul className="border-t border-foreground/80">
          {siteConfig.industries.map((industry) => (
            <li key={industry.slug} id={industry.slug} className="grid scroll-mt-24 gap-8 border-b border-border py-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.08]">{industry.title}</h2>
                <p className="mt-4 max-w-md text-lg leading-8">{industry.summary}</p>
              </div>
              <div className="lg:col-span-3 lg:col-start-7">
                <h3 className="text-base text-muted-foreground">Typical needs</h3>
                <ul className="mt-3 space-y-2">
                  {industry.needs.map((need) => (
                    <li key={need} className="text-lg text-foreground">
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3">
                <h3 className="text-base text-muted-foreground">Related services</h3>
                <ul className="mt-3 space-y-2">
                  {industry.services.map((slug) => {
                    const service = getService(slug);
                    return service ? (
                      <li key={slug}>
                        <Link href={`/services/${slug}`} prefetch={false} className="text-link text-lg">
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
