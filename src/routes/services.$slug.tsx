import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router";
import { ArrowRight, Phone, Check, HelpCircle, MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { serviceImages } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PhotoQuoteSection, SmsLink } from "@/components/sms-link";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) {
      return pageHead({
        title: `Services | ${business.name}`,
        description: `${business.name} junk removal services in Naples and Southwest Florida.`,
        path: "/services",
      });
    }
    return pageHead({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/services/${service.slug}`,
      image: serviceImages[service.slug].src,
    });
  },
  loader: ({ params }) => {
    if (!services.some((s) => s.slug === params.slug))
      throw redirect({ to: "/services" });
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    notFound();
    return null; // unreachable — notFound() throws — narrows service for TS
  }
  const other = service.related.map((r) => services.find((x) => x.slug === r)!);
  const img = serviceImages[service.slug];

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary py-14 text-primary-foreground lg:py-20">
        <div className="absolute inset-0 -z-10">
          <img
            src={img.src}
            width={img.width}
            height={img.height}
            alt=""
            aria-hidden
            style={{ objectPosition: img.position }}
            className="h-full w-full object-cover opacity-25"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal>
            <nav className="mb-4 flex items-center gap-2 text-xs font-semibold text-primary-foreground/70">
              <Link to="/" className="hover:text-accent-soft">
                Home
              </Link>
              <span>/</span>
              <Link to="/services" className="hover:text-accent-soft">
                Services
              </Link>
              <span>/</span>
              <span className="text-accent-soft">{service.title}</span>
            </nav>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-soft">
              {business.name}
            </span>
            <h1 className="mt-2 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {service.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
              {service.heroIntro}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                Text Us a Photo for a Free Quote{" "}
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </SmsLink>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview + items + benefits */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Overview
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              About our {service.title.toLowerCase()} service
            </h2>
            {service.overview.map((para) => (
              <p
                key={para}
                className="mt-4 text-base leading-relaxed text-muted-foreground"
              >
                {para}
              </p>
            ))}
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
              <h3 className="font-display text-lg font-bold text-foreground">
                What we can remove
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                {service.confirm}
              </p>
            </div>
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
            <div className="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground">
              <h3 className="font-display text-lg font-bold">Benefits</h3>
              <ul className="mt-4 space-y-2.5">
                {service.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2.5 text-sm font-semibold"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-primary">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Situations, pricing, preparation */}
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 px-4 lg:grid-cols-3 lg:gap-6 lg:px-8">
          <Reveal className="h-full">
            <div className="h-full rounded-2xl border border-border bg-white p-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                When customers need this
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.situations.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={3}
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80} className="h-full">
            <div className="h-full rounded-2xl border border-border bg-white p-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                What affects the price
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {service.pricing.intro}
              </p>
              <ul className="mt-3 space-y-2">
                {service.pricing.factors.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={3}
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={160} className="h-full">
            <div className="h-full rounded-2xl border border-border bg-white p-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                How to prepare
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.prep.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={3}
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <HelpCircle className="h-3.5 w-3.5" /> {service.title} FAQs
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Common questions
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {service.faqs.map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <details className="group rounded-xl border border-border bg-card p-5">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PhotoQuoteSection
        className="bg-secondary/60"
        title="Text Us a Photo for a Free Quote"
        text={`Send photos of what you need removed, your service location, and any access restrictions or scheduling needs. We'll discuss ${service.title.toLowerCase()} pricing and pickup availability.`}
      />

      {/* Where we offer this service */}
      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 text-center lg:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            {service.title} Across Southwest Florida
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: a.slug }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2.4} />
                  {service.title} in {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-secondary/60 py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Related services
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {other.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-24px_rgba(0,0,0,0.3)]"
              >
                <p className="font-display text-sm font-bold text-foreground">
                  {s.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {s.short}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Learn More
                  <span className="sr-only"> about {s.title}</span>{" "}
                  <ArrowRight
                    className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
