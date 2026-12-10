import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardList,
  CalendarClock,
  Sparkles,
} from "lucide-react";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PhotoQuoteSection, SmsLink } from "@/components/sms-link";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead({
      title: `How It Works | ${business.name} Junk Removal`,
      description: `See how ${business.name} makes junk removal simple in Naples and Southwest Florida: text us a photo, get a free quote, and we haul it away.`,
      path: "/how-it-works",
    }),
  component: HowItWorks,
});

const steps = [
  {
    icon: ClipboardList,
    n: "01",
    title: "Text Us a Photo",
    text: "Send us photos of the items you need removed along with your service location.",
  },
  {
    icon: CalendarClock,
    n: "02",
    title: "Get a Free Quote",
    text: "We'll discuss your removal needs, pricing, and pickup availability. Same-day pickup is offered when scheduling permits.",
  },
  {
    icon: Sparkles,
    n: "03",
    title: "We Haul It Away",
    text: "We handle the lifting, loading, and removal so you can enjoy a cleaner space.",
  },
];

function HowItWorks() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Our Process"
        title="Junk Removal in Three Easy Steps"
        text="We keep junk removal straightforward from start to finish. Here's exactly what to expect when you work with us."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <s.icon className="h-6 w-6" strokeWidth={2.2} />
                    </span>
                    <span className="font-display text-4xl font-extrabold text-primary/15">
                      {s.n}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-foreground">
                    {s.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 rounded-2xl bg-primary p-8 text-center text-primary-foreground lg:p-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
              Text us a photo today and take the first step toward a
              clutter-free space.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                Text Us a Photo for a Free Quote{" "}
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </SmsLink>
            </div>
          </Reveal>
        </div>
      </section>
      <PhotoQuoteSection className="bg-secondary/60" />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="bg-primary py-14 text-primary-foreground lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-soft">
            {eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
