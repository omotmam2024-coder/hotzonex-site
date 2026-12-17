import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Hotzonex IT Solutions handles your information on this website, in quote requests and on our Wi-Fi network.",
  alternates: { canonical: "/privacy" },
};

// Keep this list in step with what the site actually does.
const sections = [
  {
    title: "Quote requests",
    items: [
      "When you send the quote form, we receive your name, phone number, the service and location you choose, and anything else you write (organization, email, message). The form sends these details to us by email through our email provider, Resend.",
      "We use them only to reply to your request and prepare a quote. We do not sell them or add you to marketing lists.",
    ],
  },
  {
    title: "This website",
    items: [
      "The site uses Vercel Web Analytics to count page visits and clicks on the WhatsApp, phone and quote buttons. It uses no cookies and does not identify individual visitors.",
      "WhatsApp, phone, email and map links open those services directly. Their own privacy policies apply to anything you send through them.",
      "The site is hosted on Vercel, which keeps standard technical logs (such as IP address and the pages requested) to operate and secure the service.",
    ],
  },
  {
    title: "On Hotzonex Wi-Fi networks",
    items: [
      "Hotzonex keeps only the minimal records required by law. We do not build profiles of customer browsing; access records are used solely for network security, troubleshooting and legal compliance.",
      "Our networks use secure connections, but always make sure you are on a trusted website before entering payment or personal details.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="text-4xl font-black">Privacy policy</h1>
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-extrabold">{section.title}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-primary">
              {section.items.map((item) => (
                <li key={item} className="text-base leading-7 text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-12 text-base leading-7">
        To ask what we hold about you or to have it deleted, call or WhatsApp {siteConfig.contact.phone} or email{" "}
        {siteConfig.contact.email}.
      </p>
    </div>
  );
}
