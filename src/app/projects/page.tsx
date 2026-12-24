import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PageIntro, QuoteSection } from "@/components/sections";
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
      <PageIntro title="Work we have delivered" />
      <ul className="wrap grid gap-x-12 gap-y-16 pb-20 md:grid-cols-2 lg:pb-28">
        {siteConfig.projects.map((project) => {
          const image = project.image ? siteImage(project.image) : null;
          return (
            <li key={`${project.client}-${project.year}`}>
              {image && (
                <Image src={image.src} alt={image.alt} placeholder="blur" sizes="(max-width: 768px) 100vw, 560px" className="aspect-video w-full object-cover" />
              )}
              <div className="pt-6">
                <p className="text-sm font-semibold text-copper">
                  {project.sector}, {project.location}, {project.year}
                </p>
                <h2 className="mt-2 text-2xl">{project.client}</h2>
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
