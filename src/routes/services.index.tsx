import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { serviceImages } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      title: `Junk Removal Services in Naples & Southwest Florida | ${business.name}`,
      description: `Junk removal, debris removal, appliance removal, property cleanouts, furniture removal and general hauling from ${business.name} in Naples and Southwest Florida.`,
      path: "/services",
    }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="What We Remove"
        title="Junk Removal Services in Southwest Florida"
        text="From bulky furniture to full-property cleanouts, get the help you need to clear unwanted items and reclaim your space."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60} as="article">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    <img
                      src={serviceImages[s.slug].src}
                      width={serviceImages[s.slug].width}
                      height={serviceImages[s.slug].height}
                      alt={serviceImages[s.slug].alt}
                      style={{ objectPosition: serviceImages[s.slug].position }}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {s.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Learn More{" "}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={2.4}
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
