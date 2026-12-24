"use client";

import { ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";


export type Faq = { category: string; question: string; answer: string };

export function FaqClient({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  // Tracked by question rather than list position, so filtering never opens a different answer.
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqs[0]?.question ?? null);

  const categories = useMemo(() => ["All", ...new Set(faqs.map((item) => item.category))], [faqs]);

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return faqs.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, faqs, query]);

  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="faq-search" className="mb-2 block text-base font-semibold text-foreground">
          Search the questions
        </label>
        <div className="flex items-center gap-3 rounded-md border border-foreground/25 bg-background px-3.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
          <input
            id="faq-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions or answers"
            className="h-12 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={category === activeCategory}
            onClick={() => setActiveCategory(category)}
            className={category === activeCategory ? "min-h-10 rounded-full bg-foreground px-4 text-sm font-semibold text-background" : "min-h-10 rounded-full border border-foreground/25 px-4 text-sm font-semibold text-foreground hover:border-foreground"}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="border-t border-foreground/80">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((item) => {
            const isOpen = openQuestion === item.question;

            return (
              <div key={`${item.category}-${item.question}`} className="border-b border-border">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                >
                  <div>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                    <h2 className="mt-1 text-xl text-foreground">{item.question}</h2>
                  </div>
                  <ChevronDown aria-hidden className={isOpen ? "h-5 w-5 shrink-0 rotate-180 transition-transform" : "h-5 w-5 shrink-0 transition-transform"} />
                </button>

                {isOpen && (
                  <div className="pb-6 pr-10">
                    <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="border-b border-border py-10">
            <p className="text-base font-medium text-foreground">No results found.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try another search term or switch categories.</p>
          </div>
        )}
      </div>
    </div>
  );
}
