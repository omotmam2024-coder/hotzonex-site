import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { QuoteSection } from "@/components/sections";
import { getService, siteConfig } from "@/config/site";
import { siteImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Projects",
  description: "Internet, Starlink, network and IT projects delivered by Hotzonex IT Solutions in South Sudan.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  // Hidden until real projects are added to siteConfig.projects.
  if (siteConfig.projects.length === 0) notFound();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="eyebrow">Projects</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Work we have delivered</h1>
      </section>
      <ul className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:pb-24">
        {siteConfig.projects.map((project) => {
          const image = project.image ? siteImage(project.image) : null;
          return (
            <li key={`${project.client}-${project.year}`} className="overflow-hidden rounded-2xl border border-border bg-card">
              {image && (
                <Image src={image.src} alt={image.alt} placeholder="blur" sizes="(max-width: 768px) 100vw, 560px" className="aspect-video w-full object-cover" />
              )}
              <div className="p-6">
                <p className="text-sm font-semibold text-primary">
                  {project.sector}, {project.location}, {project.year}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">{project.client}</h2>
                <p className="mt-1 text-sm font-medium text-foreground">{getService(project.service)?.title}</p>
                <h3 className="mt-5 text-sm font-bold text-foreground">The challenge</h3>
                <p className="mt-1 text-base leading-7">{project.challenge}</p>
                <h3 className="mt-4 text-sm font-bold text-foreground">The result</h3>
                <p className="mt-1 text-base leading-7">{project.result}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <QuoteSection />
    </>
  );
}
