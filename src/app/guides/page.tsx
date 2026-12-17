import type { Metadata } from "next";
import Link from "next/link";

import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Internet and WiFi Guides for Juba, South Sudan",
  description: "Plain guides from Hotzonex: choosing home and office internet in Juba, and starting a WiFi voucher business in South Sudan.",
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="max-w-3xl text-4xl font-extrabold text-foreground sm:text-5xl">Internet and WiFi guides for South Sudan.</h1>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {guides.map((guide) => (
          <article key={guide.slug} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-2xl font-extrabold text-foreground">
              <Link href={`/guides/${guide.slug}`} prefetch={false} className="hover:underline">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{guide.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
