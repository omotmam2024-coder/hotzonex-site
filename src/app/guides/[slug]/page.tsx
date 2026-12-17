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
  if (block.type === "h2") return <h2 className="mt-10 text-2xl font-extrabold text-foreground">{block.text}</h2>;
  if (block.type === "p") {
    return (
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        <GuideText text={block.text} />
      </p>
    );
  }
  if (block.type === "table") {
    return (
      <div className="mt-5 overflow-x-auto rounded-2xl border border-border" tabIndex={0} role="region" aria-label={block.columns.join(", ")}>
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-card text-foreground">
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
    <List className={`mt-4 space-y-2 pl-6 text-base leading-7 text-muted-foreground ${List === "ol" ? "list-decimal" : "list-disc"}`}>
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
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/guides" prefetch={false} className="text-sm font-medium text-primary">
        Guides
      </Link>
      <h1 className="mt-4 text-4xl font-extrabold text-foreground sm:text-5xl">{guide.title}</h1>
      {guide.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}

      <h2 className="mt-10 text-2xl font-extrabold text-foreground">Common questions</h2>
      {guide.faqs.map((faq) => (
        <section key={faq.question} className="mt-5">
          <h3 className="text-lg font-bold text-foreground">{faq.question}</h3>
          <p className="mt-2 text-base leading-7 text-muted-foreground">
            <GuideText text={faq.answer} />
          </p>
        </section>
      ))}

      <div className="mt-10">
        <Button asChild>
          <Link href="/contact#quote">Request a quote</Link>
        </Button>
      </div>
    </article>
  );
}
