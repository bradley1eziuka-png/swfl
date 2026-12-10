import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  HelpCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { business } from "@/lib/business";
import { areas, getArea } from "@/lib/areas";
import { services } from "@/lib/services";
import { images, type Photo } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PhotoQuoteSection, QuoteButtons } from "@/components/sms-link";

export const Route = createFileRoute("/service-areas/$slug")({
  loader: ({ params }) => {
    const area = getArea(params.slug);
    if (!area) throw redirect({ to: "/service-areas" });
    return { slug: area.slug };
  },
  head: ({ params }) => {
    const area = getArea(params.slug);
    if (!area) return {};
    return pageHead({
      title: area.seoTitle,
      description: area.seoDescription,
      path: `/service-areas/${area.slug}`,
      noindex: !area.index,
    });
  },
  component: AreaPage,
});

function AreaPage() {
  const { slug } = Route.useParams();
  const area = getArea(slug);
  if (!area) return null;
  const img: Photo = images[area.image];
  const featured = area.featured.map((s) =>
    services.find((x) => x.slug === s)!,
  );
  const nearby = area.nearby.map((s) => areas.find((x) => x.slug === s)!);

  return (
    <div className="overflow-x-hidden">
      <section className="bg-primary py-14 text-primary-foreground lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-2 text-xs font-semibold text-primary-foreground/70"
            >
              <Link to="/" className="hover:text-accent-soft">
                Home
              </Link>
              <span>/</span>
              <Link to="/service-areas" className="hover:text-accent-soft">
                Service Areas
              </Link>
              <span>/</span>
              <span className="text-accent-soft">{area.name}</span>
            </nav>
            <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {area.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
              {area.intro}
            </p>
            <div className="mt-6">
              <QuoteButtons />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary-foreground/90">
              {["Licensed & Insured", "Locally Owned", "Free Quotes"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check
                      aria-hidden
                      className="h-4 w-4 text-accent-soft"
                      strokeWidth={3}
                    />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {area.county}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {area.homeBase
                ? "Junk Removal From Our Home Base"
                : `What to Know About Junk Removal in ${area.name}`}
            </h2>
            <ul className="mt-6 space-y-5">
              {area.info.map((i) => (
                <li key={i.title} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {i.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {i.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-3xl border border-border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              <img
                src={img.src}
                width={img.width}
                height={img.height}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: img.position }}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-secondary/70 p-4 text-sm text-muted-foreground">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                strokeWidth={2.4}
              />
              {business.name} is locally owned, licensed and insured, and based
              in {business.primaryCity}, FL.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Services in {area.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Services that fit the situations above. All six of our services
              are available in {area.name}.
            </p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-accent"
                >
                  <h3 className="font-display text-base font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.card}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Learn more<span className="sr-only"> about {s.title}</span>{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link
              to="/services"
              className="font-semibold text-accent hover:underline"
            >
              See all junk removal services
            </Link>
          </p>
        </div>
      </section>

      <PhotoQuoteSection
        title={`Text Us a Photo for a Free ${area.name} Quote`}
        text={`Send photos of what you need removed in ${area.name} and your service location. We'll discuss pricing and arrange a convenient pickup time.`}
      />

      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <HelpCircle className="h-3.5 w-3.5" /> {area.name} FAQs
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Junk Removal in {area.name}: Common Questions
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {area.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-border bg-card p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-accent transition-transform group-open:rotate-45">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 text-center lg:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Nearby Service Areas
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: n.slug }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2.4} />
                  {n.name}, {business.state}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/service-areas"
                className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground"
              >
                All Service Areas
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
