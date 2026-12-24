import type { Metadata } from "next";

import { FaqClient, type Faq } from "@/components/faq-client";
import { PageIntro, QuoteSection } from "@/components/sections";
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
      <PageIntro
        title="Frequently asked questions"
        intro="Common questions about quotes, installation and support. Cannot find your answer? Send us a message."
      />
      <div className="wrap max-w-[56rem] pb-20 lg:pb-28">
        <FaqClient faqs={faqs} />
      </div>
      <QuoteSection />
    </>
  );
}
