import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl">We could not find that page.</h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
        The link may be out of date. Browse our services, or tell us what you need and we will get back to you.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
