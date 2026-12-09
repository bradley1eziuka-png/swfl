import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, MessagesSquare } from "lucide-react";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: `Contact ${business.name} | Free Junk Removal Quote in Naples, FL`,
      description: `Request a free junk removal quote from ${business.name} in Naples and Southwest Florida. Call ${business.phone} or send your details.`,
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Contact"
        title="Let's Get That Junk Out of Your Way"
        text={`Ready to reclaim your space? Request a free quote from ${business.name} or give us a call. We'll help you figure out exactly what you need.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              How to Reach Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request service your way
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Choose whatever's easiest: send us the form, email us, or call to
              talk it through.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Phone className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Call us
                  </p>
                  <a
                    href={business.phoneHref}
                    className="text-base font-bold text-foreground hover:text-accent"
                  >
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <MapPin className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Service area
                  </p>
                  <p className="text-base font-bold text-foreground">
                    {business.serviceArea}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {business.serviceAreas.join(", ")}, {business.state}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <MessagesSquare className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Email
                  </p>
                  <a
                    href={business.emailHref}
                    className="text-base font-bold text-foreground hover:text-accent"
                  >
                    {business.email}
                  </a>
                </div>
              </div>
            </div>
            <p className="mt-5 px-1 text-xs leading-relaxed text-muted-foreground">
              {business.name} is a mobile service. We come to you and offer
              flexible scheduling.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm
              title="Request Your Free Quote"
              subtitle="Tell us what needs to go and we'll help you take the next step."
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
