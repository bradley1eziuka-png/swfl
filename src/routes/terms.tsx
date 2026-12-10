import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: `Terms of Service | ${business.name}`,
      description: `Terms of Service for ${business.legalName}: how free quotes, scheduling and junk removal services work for customers in Naples and Southwest Florida.`,
      path: "/terms",
    }),
  component: Terms,
});

function Terms() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        text={`The terms that apply to using ${business.name}.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            These terms govern your use of this website and the services offered
            by {business.legalName} ("{business.name}").
          </p>
          <Block title="Quotes">
            Quotes are free and based on the details you share. Final pricing
            may vary based on the amount and type of items, access conditions,
            and the scope of the job.
          </Block>
          <Block title="Scheduling">
            Service times are arranged by mutual agreement and are subject to
            availability.
          </Block>
          <Block title="Items We May Decline">
            Please tell us in advance about hazardous, restricted, or regulated
            materials, or anything unusual. We may not be able to remove certain
            items and will let you know before the job.
          </Block>
          <Block title="Website Use">
            You agree to provide accurate information when requesting a quote
            and not to misuse this site.
          </Block>
          <Block title="Contact">
            Questions? Call us at{" "}
            <a href={business.phoneHref} className="font-semibold text-accent">
              {business.phone}
            </a>{" "}
            or email{" "}
            <a href={business.emailHref} className="font-semibold text-accent">
              {business.email}
            </a>
            .
          </Block>
        </div>
      </section>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-foreground">
        {title}
      </h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
