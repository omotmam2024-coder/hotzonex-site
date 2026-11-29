import Link from "next/link";

const linkClass = "font-semibold text-primary underline underline-offset-4";

/** One line of guide text, with [words](address) turned into a link. */
export function GuideText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return link[2].startsWith("/") ? (
      <Link key={index} href={link[2]} prefetch={false} className={linkClass}>
        {link[1]}
      </Link>
    ) : (
      <a key={index} href={link[2]} className={linkClass}>
        {link[1]}
      </a>
    );
  });
}
