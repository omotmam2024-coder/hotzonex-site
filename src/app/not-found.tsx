import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="wrap pb-28 pt-20">
      <h1 className="max-w-3xl text-[clamp(2.4rem,5.6vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-foreground">We could not find that page.</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
        The link may be out of date. Browse our services, or tell us what you need and we will get back to you.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/contact#quote">Request a quote</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="/services">Our services</Link>
        </Button>
        <Button variant="ghost" size="lg" asChild>
          <Link href="/">Homepage</Link>
        </Button>
      </div>
    </div>
  );
}
