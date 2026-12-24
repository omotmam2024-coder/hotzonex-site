import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GuideText } from "@/components/guide-text";
import { Button } from "@/components/ui/button";
import { guides, type GuideBlock } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  // Absolute: the search title already fills the space Google shows, without the brand after it.
  return guide ? { title: { absolute: guide.seoTitle }, description: guide.description } : { title: "Guide" };
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "h2") return <h2 className="mt-14 text-[1.75rem] leading-tight text-foreground">{block.text}</h2>;
  if (block.type === "p") {
    return (
      <p className="mt-4 text-lg leading-8 text-muted-foreground">
        <GuideText text={block.text} />
      </p>
    );
  }
  if (block.type === "table") {
    return (
      <div className="mt-6 overflow-x-auto border-y border-foreground/80" tabIndex={0} role="region" aria-label={block.columns.join(", ")}>
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="text-foreground">
            <tr>
              {block.columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map(([name, ...cells]) => (
              <tr key={name} className="border-t border-border align-top text-muted-foreground">
                <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                  {name}
                </th>
                {cells.map((cell) => (
                  <td key={cell} className="px-4 py-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  const List = block.type;
  return (
    <List className={`mt-4 space-y-2 pl-6 text-lg leading-8 text-muted-foreground marker:text-copper ${List === "ol" ? "list-decimal" : "list-disc"}`}>
      {block.items.map((item) => (
        <li key={item}>
          <GuideText text={item} />
        </li>
      ))}
    </List>
  );
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  return (
    <article className="wrap max-w-[48rem] pb-20 pt-14 lg:pb-28 lg:pt-20">
      <Link href="/guides" prefetch={false} className="text-link text-base">
        Guides
      </Link>
      <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-foreground">{guide.title}</h1>
      {guide.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}

      <h2 className="mt-14 text-[1.75rem] leading-tight text-foreground">Common questions</h2>
      {guide.faqs.map((faq) => (
        <section key={faq.question} className="mt-5">
          <h3 className="text-xl text-foreground">{faq.question}</h3>
          <p className="mt-2 text-lg leading-8 text-muted-foreground">
            <GuideText text={faq.answer} />
          </p>
        </section>
      ))}

      <div className="mt-10">
        <Button asChild size="lg">
          <Link href="/contact#quote">Request a quote</Link>
        </Button>
      </div>
    </article>
  );
}
