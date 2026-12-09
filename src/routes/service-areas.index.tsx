import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PhotoQuoteSection, QuoteButtons } from "@/components/sms-link";

export const Route = createFileRoute("/service-areas/")({
  head: () =>
    pageHead({
      title: `Junk Removal Service Areas in Southwest Florida | ${business.name}`,
      description:
        "Naples-based junk removal serving Marco Island, Bonita Springs, Estero, Fort Myers and Cape Coral. Text a photo to SWFL Service Solutions for a free quote.",
      path: "/service-areas",
    }),
  component: ServiceAreasIndex,
});

function ServiceAreasIndex() {
  return (
    <div className="overflow-x-hidden">
      <section className="bg-primary py-14 text-primary-foreground lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-soft">
              Service Areas
            </span>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Junk Removal Service Areas in Southwest Florida
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
              {business.name} is a locally owned junk removal business based in
              Naples, FL. We serve Naples and the surrounding Southwest Florida
              communities listed below. Text us a photo for a free quote and ask
              about same-day pickup availability.
            </p>
            <div className="mt-6">
              <QuoteButtons />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Where We Work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Choose your city to see the services we offer there and how to
              request a quote.
            </p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a, i) => (
              <Reveal key={a.slug} delay={i * 60} as="li">
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: a.slug }}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]"
                >
                  <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={2.4} />
                    {a.homeBase ? "Home base" : a.county}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-foreground">
                    Junk Removal in {a.name}, {business.state}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {a.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    View {a.name} service details{" "}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2.4}
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Services Available in Every Area
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The same licensed and insured service in each community. Same-day
              pickup is offered when scheduling and availability permit.
            </p>
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PhotoQuoteSection />
    </div>
  );
}
