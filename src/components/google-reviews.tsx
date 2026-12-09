import { Star } from "lucide-react";
import { business, googleRating, googleReviews } from "@/lib/business";
import { Reveal } from "@/components/reveal";

const GOLD = "#FBBC04";

export function Stars({
  rating = 5,
  className = "h-4 w-4",
}: {
  rating?: number;
  className?: string;
}) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={className}
          fill={i < rating ? GOLD : "none"}
          stroke={i < rating ? GOLD : "currentColor"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

const average = googleRating.average.toFixed(1);
const reviewWord = googleRating.count === 1 ? "Review" : "Reviews";

/** Compact rating line for the hero. */
export function HeroRating() {
  return (
    <p
      className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-primary-foreground"
      aria-label={`${average} out of 5 stars on Google, ${googleRating.count} ${reviewWord.toLowerCase()}`}
    >
      <Stars className="h-4 w-4" />
      <span>
        {average} Stars on Google · {googleRating.count} {reviewWord}
      </span>
    </p>
  );
}

export function GoogleReviewsSection() {
  const { items, profileUrl } = googleReviews;
  if (items.length === 0) return null;
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Customer Reviews
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            See why customers trust {business.name} for junk removal and hauling
            in {business.primaryCity} and Southwest Florida.
          </p>
          <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-foreground">
            <Stars />
            <span>
              {average} out of 5 stars · {googleRating.count} Google{" "}
              {reviewWord.toLowerCase()}
            </span>
          </p>
        </Reveal>

        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((r, i) => (
            <Reveal key={r.author} delay={i * 80} as="li">
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-white p-6">
                <div
                  className="flex items-center justify-between gap-3"
                  role="img"
                  aria-label={`${r.rating} out of 5 stars`}
                >
                  <Stars rating={r.rating} className="h-5 w-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Google review
                  </span>
                </div>
                {r.text && (
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                    “{r.text}”
                  </blockquote>
                )}
                <figcaption
                  className={`${
                    r.text ? "mt-5 border-t border-border pt-4" : "mt-4"
                  } text-sm font-semibold text-foreground`}
                >
                  {r.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        {profileUrl && (
          <p className="mt-8 text-center">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent hover:underline"
            >
              See our reviews on Google
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
