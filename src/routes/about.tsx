import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  ClipboardCheck,
  MapPin,
  Truck,
  Handshake,
  PackageCheck,
  MessageSquareText,
} from "lucide-react";
import { business } from "@/lib/business";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { SmsLink } from "@/components/sms-link";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: `About ${business.name} | Naples Junk Removal`,
      description: `Meet ${business.name}, a locally owned junk removal company founded by Naples native ${business.owner}. Honest pricing and free photo quotes in Southwest Florida.`,
      path: "/about",
    }),
  component: About,
});

const perks = [
  {
    icon: MapPin,
    title: "Locally Owned & Operated",
    text: "Founded by a Naples native who understands the Southwest Florida community.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    text: "Professional service with peace of mind.",
  },
  {
    icon: ClipboardCheck,
    title: "Free Quotes",
    text: "Text photos and your location to know what to expect before moving forward with your removal project.",
  },
  {
    icon: Handshake,
    title: "Honest Pricing",
    text: "Straightforward quotes and clear answers about what affects the price.",
  },
  {
    icon: PackageCheck,
    title: "Careful With Your Property",
    text: "We take care when lifting, carrying and loading your items.",
  },
  {
    icon: MessageSquareText,
    title: "Easy, Professional Communication",
    text: "Quotes, questions and scheduling are handled by text or phone, whichever you prefer.",
  },
];

function About() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="About Us"
        title={`Meet ${business.name}`}
        text="A locally owned junk removal company based in Naples, Florida and serving Southwest Florida."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              <img
                src={images.garageBefore.src}
                width={images.garageBefore.width}
                height={images.garageBefore.height}
                alt={images.garageBefore.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
                style={{ objectPosition: images.garageBefore.position }}
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <Truck className="h-3.5 w-3.5" /> Our Story
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Your Local Southwest Florida Junk Removal Team
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                {business.name} was founded by {business.owner}, a Naples native
                who saw a need for reliable, professional junk removal
                throughout Southwest Florida.
              </p>
              <p>
                Having grown up in Naples, {business.ownerFirstName} understands
                the local community and the importance of dependable service.
                His goal is to make clearing out unwanted items as simple and
                stress-free as possible for every customer.
              </p>
              <p>
                As a locally owned, licensed, and insured business,{" "}
                {business.name} takes pride in hard work, honest pricing, and
                clear communication. We do the lifting, loading and hauling, and
                we treat your property with care. Whether you need a single item
                removed or an entire property cleaned out, we're here to help.
              </p>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Explore our{" "}
              <Link
                to="/services"
                className="font-semibold text-accent hover:underline"
              >
                junk removal services
              </Link>{" "}
              or see the{" "}
              <Link
                to="/service-areas"
                className="font-semibold text-accent hover:underline"
              >
                Southwest Florida communities we serve
              </Link>
              .
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <SmsLink className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                Text Us a Photo for a Free Quote{" "}
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </SmsLink>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} />{" "}
                {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              What You Can Expect
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Why choose us
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                    <p.icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
