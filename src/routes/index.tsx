import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  MessageSquareText,
  ShieldCheck,
  ClipboardCheck,
  MapPin,
  CalendarClock,
  Check,
  Quote,
} from "lucide-react";
import { business, reviews } from "@/lib/business";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { images, serviceImages } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PhotoQuoteCard, SmsLink } from "@/components/sms-link";
import { Reveal } from "@/components/reveal";
import { GoogleReviewsSection, HeroRating } from "@/components/google-reviews";
import { ContactSection } from "@/components/contact-section";
import { BeforeAfter } from "@/components/before-after";
import { WorkVideo } from "@/components/video-section";

export const Route = createFileRoute("/")({
  head: () => {
    const h = pageHead({
      title: `Same-Day Junk Removal Naples, FL | ${business.name}`,
      description:
        "Need junk removal in Naples, FL? We haul away furniture, appliances, debris and unwanted clutter. Text a photo for a free quote. Same-day pickup available.",
      path: "/",
    });
    return {
      ...h,
      // Hero image is the LCP element: start fetching it immediately.
      links: [
        ...h.links,
        {
          rel: "preload",
          as: "image",
          href: images.hero.src,
          type: "image/webp",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Index,
});

const heroTrust = [
  "Licensed & Insured",
  "Locally Owned",
  "Free Quotes",
  "Same-Day Service Available",
];

const trustStrip = [
  {
    icon: ClipboardCheck,
    title: "Free Quotes",
    text: "Upfront pricing with no obligation.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    text: "Professional service you can trust.",
  },
  {
    icon: MapPin,
    title: "Locally Owned",
    text: "Proudly based in Naples, FL.",
  },
  {
    icon: CalendarClock,
    title: "Same-Day Service Available",
    text: "Subject to availability. Text to check.",
  },
];

const steps = [
  {
    n: "01",
    title: "Text Us a Photo",
    text: "Send us photos of the items you need removed along with your service location.",
  },
  {
    n: "02",
    title: "Get a Free Quote",
    text: "We'll discuss your removal needs, pricing, and pickup availability.",
  },
  {
    n: "03",
    title: "We Haul It Away",
    text: "We handle the lifting, loading, and removal so you can enjoy a cleaner space.",
  },
];

const differentiators = [
  {
    title: "Locally Owned & Operated",
    text: "Founded by Naples native Jovanie Hall, who knows the community we serve.",
  },
  {
    title: "Licensed & Insured",
    text: "Professional junk removal with added peace of mind.",
  },
  {
    title: "Free Photo Quotes",
    text: "Text photos and your location to know what to expect before scheduling.",
  },
  {
    title: "Honest Pricing",
    text: "Straightforward quotes and clear communication.",
  },
  {
    title: "Careful With Your Property",
    text: "We take care when carrying and loading your items.",
  },
  {
    title: "Full-Service Removal",
    text: "We handle the lifting, loading and hauling for you.",
  },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <HowItWorks />
      <GallerySection />
      <GoogleReviewsSection />
      <WhyChooseUs />
      <ReviewsSection />
      <ServiceAreas />
      <FAQSection />
      <FinalCTA />
      <ContactSection id="contact" />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary lg:flex lg:min-h-[calc(100svh-var(--header-height))] lg:items-center">
      <div className="absolute inset-0 -z-10">
        <img
          src={images.hero.src}
          width={images.hero.width}
          height={images.hero.height}
          alt={images.hero.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: images.hero.position }}
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/65 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 px-4 py-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-10">
        <div className="lg:col-span-6 xl:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/25 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/90">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-accent-soft"
              />
              Locally Owned in Naples, FL
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-[17ch] text-balance font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-primary-foreground sm:max-w-[20ch] sm:text-5xl lg:max-w-[16ch] lg:text-[3.4rem] xl:max-w-[17ch] xl:text-[3.7rem]">
              Same-Day Junk Removal &amp; Hauling in Naples, FL
            </h1>
            <p className="mt-4 font-display text-xl font-medium text-accent-soft sm:text-2xl">
              Fast Pickup. Honest Pricing. No Heavy Lifting.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-[34rem] text-base leading-[1.7] text-primary-foreground/85 lg:leading-[1.6]">
              {business.name} helps homeowners and businesses throughout Naples
              and Southwest Florida get rid of unwanted furniture, appliances,
              debris, and clutter. From single-item pickups to full property
              cleanouts, we handle the heavy lifting. Text us a photo for a free
              quote and check today&apos;s availability.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-5">
              <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> Text
                Us a Photo
              </SmsLink>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/40 px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> Call{" "}
                {business.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 lg:mt-5 lg:gap-y-2">
              {heroTrust.map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-sm font-semibold text-primary-foreground/90"
                >
                  <Check
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-accent-soft"
                    strokeWidth={3}
                  />
                  {label}
                </li>
              ))}
            </ul>
            <HeroRating />
            <p className="mt-3 text-xs text-primary-foreground/60">
              Same-day service is subject to availability.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <Reveal delay={120}>
            <PhotoQuoteCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px overflow-hidden px-0 sm:grid-cols-4 lg:px-8">
        {trustStrip.map((t) => (
          <div
            key={t.title}
            className="flex items-start gap-3 px-4 py-6 lg:px-6 lg:py-7"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
              <t.icon className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">{t.title}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                {t.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            What We Remove
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal Services in Naples, FL
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            From single-item pickups to full property cleanouts, we provide
            residential and commercial junk removal throughout Southwest
            Florida.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const img = serviceImages[s.slug];
            return (
              <Reveal key={s.slug} delay={i * 60} as="article">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    <img
                      src={img.src}
                      width={img.width}
                      height={img.height}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: img.position }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {i === 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
                        Our Core Service
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {s.card}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Learn More
                      <span className="sr-only"> about {s.title}</span>{" "}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={2.4}
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Our Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal in Three Easy Steps
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.2)]">
                <span className="font-display text-5xl font-extrabold text-accent/15">
                  {s.n}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
            <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> Text Us
            a Photo for a Free Quote
          </SmsLink>
        </Reveal>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Our Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Before &amp; After Results
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            See the difference professional junk removal can make. Explore a
            debris removal project completed by {business.name}.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-4xl">
          <BeforeAfter
            before={images.debrisBefore}
            after={images.debrisAfter}
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              On the Job
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              See Our Team in Action
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Watch {business.name} tackle a cleanout project in Southwest
              Florida.
            </p>
            <Link
              to="/gallery"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              View Our Project Gallery{" "}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <WorkVideo />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-primary py-16 text-primary-foreground lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary-foreground/15 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)]">
            <img
              src={images.garageAfter.src}
              width={images.garageAfter.width}
              height={images.garageAfter.height}
              alt={images.garageAfter.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-soft">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your Local Naples Junk Removal Company
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/80">
            Founded by Naples native {business.owner}, {business.name} is a
            locally owned junk removal company serving homeowners and businesses
            throughout Naples and Southwest Florida. We focus on honest pricing,
            clear communication, and careful handling of your property, and we
            do the lifting, loading and hauling for you.{" "}
            <Link
              to="/about"
              className="font-semibold text-accent-soft hover:underline"
            >
              Learn More About Us
            </Link>
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {differentiators.map((p) => (
              <li
                key={p.title}
                className="rounded-xl bg-primary-foreground/10 px-3.5 py-3"
              >
                <p className="flex items-center gap-2 text-sm font-bold">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-primary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p.title}
                </p>
                <p className="mt-1 pl-7 text-xs leading-snug text-primary-foreground/70">
                  {p.text}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
              <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> Text
              Us a Photo for a Free Quote
            </SmsLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Hidden until real, verified reviews are added in lib/business.ts.
function ReviewsSection() {
  if (reviews.length === 0) return null;
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Customer Experience
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            What Customers Say
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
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
        <Reveal className="mt-8 text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            See all reviews{" "}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceAreas() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
        <Reveal>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Service Areas
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal Throughout Southwest Florida
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Based in Naples, FL, {business.name} provides junk removal, debris
            hauling, appliance removal, and property cleanouts across the
            surrounding Southwest Florida communities.
          </p>
          <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
            {areas.map((a, i) => (
              <li key={a.slug}>
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: a.slug }}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    i === 0
                      ? "border-accent bg-accent text-accent-foreground hover:bg-brand-dark"
                      : "border-border bg-card text-foreground hover:border-accent hover:text-accent",
                  ].join(" ")}
                >
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2.4} />
                  {a.name}, {business.state}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm">
            <Link
              to="/service-areas"
              className="font-semibold text-accent hover:underline"
            >
              View all service areas
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const areaList = `${business.serviceAreas.slice(0, -1).join(", ")}, and ${
  business.serviceAreas[business.serviceAreas.length - 1]
}`;

const faqs = [
  {
    q: "How much does junk removal cost in Naples, FL?",
    a: "Pricing depends on the amount and type of items, how much labor is involved, how easy they are to access, and your location. Text us photos and your service location for a free quote before you schedule.",
  },
  {
    q: "Do you offer same-day junk removal in Naples?",
    a: "Yes, when scheduling and availability permit. Text us a photo of what you need removed, along with your location, and we'll let you know what is possible today.",
  },
  {
    q: "What types of junk do you remove?",
    a: "We remove unwanted furniture, appliances, household junk, debris and other bulky items from homes and businesses. For debris, construction materials, yard waste or unusual items, text us photos so we can confirm what we can take. Hazardous or regulated materials are not part of our standard service.",
  },
  {
    q: "Do you remove old furniture and appliances?",
    a: "Yes. We remove couches, mattresses, dressers, tables, refrigerators, washers, dryers and other bulky household items. Appliances must be safely disconnected before removal, so tell us if yours is still connected.",
  },
  {
    q: "Do you offer full property cleanouts?",
    a: "Yes. We clear garages, homes, rental properties and storage spaces. Send photos of each area and tell us what stays and what goes.",
  },
  {
    q: "Do I need to move my junk outside?",
    a: "No. We do the lifting and carry items out from where they are. Let us know about stairs, elevators, gates or building rules so we can plan ahead.",
  },
  {
    q: "How does a photo quote work?",
    a: `Text ${business.phone} with photos of the items you want removed, your service location, and any access restrictions or scheduling requirements. We'll discuss pricing and pickup availability. Prefer to talk? You can call that number instead.`,
  },
  {
    q: "What areas do you serve?",
    a: `We are based in Naples and serve ${areaList}. Text us your location to confirm availability.`,
  },
  {
    q: "How do I schedule a pickup?",
    a: "After you text us photos and we agree on a quote, we'll arrange a convenient pickup time based on your needs and our availability.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. SWFL Service Solutions is a locally owned, licensed and insured junk removal business based in Naples, Florida.",
  },
];

function FAQSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal FAQs
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <details className="group rounded-xl border border-border bg-card p-5 transition-colors open:shadow-[0_10px_30px_-22px_rgba(0,0,0,0.3)]">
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
  );
}

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-16 text-primary-foreground lg:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Need Junk Removed in Naples?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85">
            From a single bulky item to a full property cleanout, we're ready to
            help. Text us a photo and your location for a free quote.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
              <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> Text
              Us a Photo for a Free Quote
            </SmsLink>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
            >
              <Phone className="h-4 w-4" strokeWidth={2.6} /> Call{" "}
              {business.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
