import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { QuoteForm } from "@/components/quote-form";
import { phoneHref, siteConfig, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Request a quote from Hotzonex IT Solutions for internet, Starlink, networking, MikroTik hotspots, CCTV, computers, IT support or a website in South Sudan.",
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
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8 lg:py-20">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Request a quote</h1>
        <p className="mt-5 text-lg leading-8">
          Tell us what you need and where. Our team will contact you to discuss the site and send a written quote.
        </p>

        <ul className="mt-10 space-y-5">
          {channels.map((channel) => (
            <li key={channel.label} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <channel.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{channel.label}</p>
                {channel.href ? (
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="break-all text-base text-primary underline-offset-4 hover:underline"
                  >
                    {channel.value}
                  </a>
                ) : (
                  <p className="text-base">{channel.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div id="quote" className="scroll-mt-32">
        <QuoteForm />
      </div>
    </div>
  );
}
