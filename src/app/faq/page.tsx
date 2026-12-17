import type { Metadata } from "next";

import { FaqClient, type Faq } from "@/components/faq-client";
import { QuoteSection } from "@/components/sections";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about quotes, installation, Starlink, MikroTik, support and payment from Hotzonex IT Solutions in Juba, South Sudan.",
  alternates: { canonical: "/faq" },
};

// General questions first, then the questions each service page answers.
const faqs: Faq[] = [
  ...siteConfig.faqs,
  ...siteConfig.services.flatMap((service) => service.faqs.map((faq) => ({ ...faq, category: service.shortTitle }))),
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="eyebrow">FAQ</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Frequently asked questions</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Common questions about quotes, installation and support. Cannot find your answer? Send us a message.
        </p>
        <div className="mt-10">
          <FaqClient faqs={faqs} />
        </div>
      </div>
      <QuoteSection />
    </>
  );
}
