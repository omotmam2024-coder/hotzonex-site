import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/sections";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Internet and WiFi Guides for Juba, South Sudan",
  description: "Plain guides from Hotzonex: choosing home and office internet in Juba, and starting a WiFi voucher business in South Sudan.",
};

export default function GuidesPage() {
  return (
    <>
      <PageIntro title="Internet and Wi-Fi guides for South Sudan" />
      <div className="wrap pb-20 lg:pb-28">
        <ul className="grid gap-x-12 border-t border-foreground/80 lg:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-b border-border">
              <article className="py-8">
                <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.12]">
                  <Link href={`/guides/${guide.slug}`} prefetch={false} className="decoration-2 underline-offset-[0.2em] hover:text-primary hover:underline">
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-xl text-lg leading-8">{guide.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
