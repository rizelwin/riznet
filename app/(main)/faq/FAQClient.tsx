"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, CheckCircle2, List } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  category: string;
  items: FAQItem[];
}

interface FAQClientProps {
  faqs: FAQCategory[];
}

const formatText = (text: string) => {
  return text.split(/(\*\*.*?\*\*)/g).map((chunk, i) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {chunk.slice(2, -2)}
        </strong>
      );
    }
    return chunk;
  });
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .trim();

export function FAQClient({ faqs }: FAQClientProps) {
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  return (
    <div className="space-y-10">
      <nav
        aria-label="Table of contents"
        className="rounded-2xl border border-border/50 bg-white/40 dark:bg-white/5 backdrop-blur-sm p-5 md:p-6"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
          <List className="h-4 w-4" aria-hidden="true" />
          On this page
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
          {faqs.map((cat, i) => (
            <li key={cat.category}>
              <a
                href={`#${slugify(cat.category)}`}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-primary/10 hover:text-primary transition-all group"
              >
                <span className="text-xs font-mono text-muted-foreground/60 group-hover:text-primary/80 transition-colors shrink-0 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-medium truncate">{cat.category}</span>
                <span className="text-xs text-muted-foreground ml-auto shrink-0 tabular-nums">
                  {cat.items.length} Q
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-10">
        {faqs.map((category, idx) => (
          <section
            key={category.category}
            id={slugify(category.category)}
            className="scroll-mt-24 space-y-5"
            aria-labelledby={`heading-${idx}`}
          >
            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm shrink-0"
              >
                {category.category}
              </Badge>
              <div
                className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-xl p-2 md:p-4 transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue={idx === 0 ? `item-${idx}-0` : undefined}
              >
                {category.items.map((item, itemIdx) => (
                  <AccordionItem
                    key={itemIdx}
                    value={`item-${idx}-${itemIdx}`}
                    className="border-border/40 px-4 last:border-b-0"
                  >
                    <AccordionTrigger className="text-left font-semibold text-base md:text-lg hover:no-underline py-4 transition-colors hover:text-primary">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed text-base pt-2 pb-4">
                      {formatText(item.a)}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        ))}
      </div>

      <section
        aria-label="Page feedback"
        className="rounded-2xl border border-border/50 bg-white/40 dark:bg-white/5 backdrop-blur-sm p-6 md:p-8 text-center"
      >
        {!feedback ? (
          <>
            <h2 className="text-lg font-semibold mb-2">
              Did this page answer your questions?
            </h2>
            <p className="text-muted-foreground mb-5 text-sm">
              Your feedback helps us improve our support content.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFeedback("yes")}
                className="gap-2"
              >
                <ThumbsUp className="h-4 w-4" aria-hidden="true" /> Yes,
                helpful
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFeedback("no")}
                className="gap-2"
              >
                <ThumbsDown className="h-4 w-4" aria-hidden="true" /> Not
                really
              </Button>
            </div>
          </>
        ) : (
          <div
            className="flex flex-col items-center gap-2"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2
              className="h-6 w-6 text-green-600 dark:text-green-400"
              aria-hidden="true"
            />
            <span className="font-medium text-green-700 dark:text-green-300">
              {feedback === "yes"
                ? "Glad we could help! Let us know if you need anything else."
                : "Sorry about that. Please reach out to our support team for further assistance."}
            </span>
            {feedback === "no" && (
              <a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm text-primary hover:underline font-medium"
              >
                Chat with support →
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  );
}