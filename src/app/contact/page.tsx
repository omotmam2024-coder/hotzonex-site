import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { QuoteForm } from "@/components/quote-form";
import { phoneHref, siteConfig, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Request a quote from Hotzonex IT Solutions for internet, Starlink, networking, MikroTik hotspots, CCTV, IT support or a website in South Sudan.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: MessageCircle, label: "WhatsApp", value: siteConfig.contact.whatsapp, href: whatsappHref(), external: true },
  { icon: Phone, label: "Phone", value: siteConfig.contact.phone, href: phoneHref },
  { icon: Mail, label: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
  { icon: MapPin, label: "Office", value: siteConfig.contact.address },
  { icon: Clock, label: "Hours", value: siteConfig.contact.hours },
];

export default function ContactPage() {
  return (
    <div className="wrap grid gap-14 pb-20 pt-14 lg:grid-cols-12 lg:pb-28 lg:pt-20">
      <div className="lg:col-span-5">
        <h1 className="text-[clamp(2.4rem,5.6vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">Request a quote</h1>
        <p className="mt-6 max-w-md text-lg leading-8 sm:text-xl sm:leading-9">
          Tell us what you need and where. We will contact you to discuss the site and send a written quote.
        </p>

        <dl className="mt-12 border-t border-foreground/80">
          {channels.map((channel) => (
            <div key={channel.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4">
              <dt className="flex items-center gap-2 text-base text-muted-foreground">
                <channel.icon className="h-4 w-4" aria-hidden />
                {channel.label}
              </dt>
              <dd className="min-w-0 text-lg">
                {channel.href ? (
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="break-words font-semibold text-foreground underline decoration-1 underline-offset-[0.22em] hover:text-primary hover:decoration-2"
                  >
                    {channel.value}
                  </a>
                ) : (
                  <span className="text-foreground">{channel.value}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div id="quote" className="scroll-mt-24 lg:col-span-7">
        <QuoteForm />
      </div>
    </div>
  );
}
