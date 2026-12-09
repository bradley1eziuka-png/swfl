import { createFileRoute, redirect } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { business, reviews } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PageHero } from "./how-it-works";

// Hidden until real, verified reviews exist: while lib/business.ts `reviews`
// is empty this route redirects home, and it is excluded from nav/sitemap.
export const Route = createFileRoute("/reviews")({
  beforeLoad: () => {
    if (reviews.length === 0) throw redirect({ to: "/" });
  },
  head: () =>
    pageHead({
      title: `Reviews | ${business.name}`,
      description: `Customer reviews for ${business.name} junk removal in Naples and Southwest Florida.`,
      path: "/reviews",
    }),
  component: Reviews,
});

function Reviews() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Customer Experience"
        title="What Customers Say"
        text={`Feedback from customers of ${business.name}.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 px-4 md:grid-cols-3 lg:px-8">
          {reviews.map((r, i) => (
            <Reveal key={r.author + i} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <Quote className="h-7 w-7 text-accent/40" strokeWidth={2} />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4 text-sm font-semibold text-foreground">
                  {r.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
