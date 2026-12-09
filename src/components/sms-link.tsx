import { useEffect, useState, type ReactNode } from "react";
import { Camera, MessageSquareText, Phone } from "lucide-react";
import { business, smsHref, smsHrefFor } from "@/lib/business";

function detectPlatform(): "ios" | "other" {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent;
  const iPadOs =
    navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod/.test(ua) || iPadOs ? "ios" : "other";
}

/**
 * Link that opens the visitor's own messaging app addressed to the business.
 * Server render and first paint use the plain `sms:` link (works everywhere);
 * after hydration the prefilled message is added in the platform's format.
 */
export function SmsLink({
  children,
  className,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  onClick?: () => void;
}) {
  const [href, setHref] = useState(smsHref);
  useEffect(() => {
    setHref(smsHrefFor(detectPlatform()));
  }, []);
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}

const steps = [
  {
    title: "Snap a Photo",
    text: "Take a picture of the items or space you need cleared.",
  },
  {
    title: "Send Us a Text",
    text: (
      <>
        Send your photos and service location to{" "}
        <span className="whitespace-nowrap">{business.phone}</span>.
      </>
    ),
  },
  {
    title: "Get Your Free Quote",
    text: "We'll discuss pricing and arrange a convenient pickup time.",
  },
];

/** White photo-quote card. Replaces the quote form in the hero. */
export function PhotoQuoteCard({
  headingLevel: H = "h2",
}: {
  headingLevel?: "h2" | "h3";
}) {
  return (
    <div className="rounded-2xl bg-white p-6 text-foreground shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] sm:p-8">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
        <Camera className="h-6 w-6" strokeWidth={2.1} />
      </span>
      <H className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-[1.7rem]">
        Text Us a Photo for a Free Quote
      </H>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Getting rid of your junk has never been easier.
      </p>

      <ol className="mt-6 space-y-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-3.5">
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accent-foreground"
            >
              {i + 1}
            </span>
            <div>
              <p className="font-display text-[0.95rem] font-bold text-foreground">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </p>
              <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                {s.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <SmsLink className="btn-accent mt-7 flex w-full items-center justify-center gap-2 px-6 py-4 text-sm">
        <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> Text Us for
        a Free Quote
      </SmsLink>
      <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
        Free quotes • Same-day service when available
      </p>
      <p className="mt-3 border-t border-border pt-3 text-center text-sm text-muted-foreground">
        No texting app? Call or text{" "}
        <a
          href={business.phoneHref}
          className="inline-flex items-center gap-1 font-bold text-foreground hover:text-accent"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={2.6} />
          {business.phone}
        </a>
      </p>
    </div>
  );
}

/** Standard text + call button pair used in page sections. */
export function QuoteButtons({
  label = "Text Us for a Free Quote",
  dark = true,
}: {
  label?: string;
  /** Dark = placed on a dark background. */
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
        <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> {label}
      </SmsLink>
      <a
        href={business.phoneHref}
        className={[
          "inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold transition-colors",
          dark
            ? "border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
            : "border-border bg-card text-foreground hover:bg-secondary",
        ].join(" ")}
      >
        <Phone
          className={dark ? "h-4 w-4" : "h-4 w-4 text-accent"}
          strokeWidth={2.6}
        />{" "}
        Call {business.phone}
      </a>
    </div>
  );
}

/** Light-background section replacing the old quote form sections. */
export function PhotoQuoteSection({
  id,
  eyebrow = "Free Quote by Text",
  title = "Text Us a Photo for a Free Quote",
  text = "Send photos of what you need removed and your service location. We'll discuss pricing and arrange a convenient pickup time.",
  className = "bg-background",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`${className} py-16 lg:py-24`}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {text}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Same-day service is available when scheduling permits. Text{" "}
            <a
              href={business.phoneHref}
              className="font-bold text-foreground hover:text-accent"
            >
              {business.phone}
            </a>{" "}
            to check availability.
          </p>
          <a
            href={business.phoneHref}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
          >
            <Phone className="h-4 w-4 text-accent" strokeWidth={2.6} /> Prefer
            to talk? Call {business.phone}
          </a>
        </div>
        <PhotoQuoteCard headingLevel="h3" />
      </div>
    </section>
  );
}
