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

/** Official multicolor Google "G" mark. */
function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden
      focusable="false"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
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
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white">
        <GoogleLogo className="h-3.5 w-3.5" />
      </span>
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
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    <GoogleLogo className="h-4 w-4" />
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
