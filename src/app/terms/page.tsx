import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms for quotes, installation, support and Wi-Fi hotspot services from Hotzonex IT Solutions.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "Installation, support and development projects",
    items: [
      "Every project is quoted in writing before work starts. The written quote sets out the equipment, the work, the price, the payment terms and the timeline, and those terms apply to that project.",
      "Work outside the agreed quote is discussed and priced with you before it is carried out.",
      "Support requests are handled during office hours unless a written support arrangement says otherwise.",
    ],
  },
  {
    title: "Public Wi-Fi hotspots",
    items: [
      "Access to Hotzonex public Wi-Fi is through prepaid vouchers, sold at Hotzonex offices. Each voucher is for one device at a time and works only at the location where it was bought.",
      "Vouchers are non-refundable once activated, and lost or stolen codes cannot be replaced.",
      "Use the network legally and fairly. Hacking, tampering with network equipment, reselling vouchers or abusing staff may lead to suspension or termination of access.",
      "Bandwidth may be managed during busy hours so that access stays fair for everyone.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="wrap max-w-[52rem] pb-20 pt-14 lg:pb-28 lg:pt-20">
      <h1 className="text-[clamp(2.4rem,5vw,4rem)] leading-[1.03] tracking-[-0.02em]">Terms of service</h1>
      <p className="mt-5 text-lg leading-8">
        These terms apply to services provided by {siteConfig.name}. Where a written quote or agreement says something
        different, that document applies.
      </p>
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl">{section.title}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-copper">
              {section.items.map((item) => (
                <li key={item} className="text-lg leading-8 text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-12 text-base leading-7">
        Questions about these terms? Call or WhatsApp {siteConfig.contact.phone} or email {siteConfig.contact.email}.
      </p>
    </div>
  );
}
