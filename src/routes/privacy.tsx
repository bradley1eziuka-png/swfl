import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: `Privacy Policy | ${business.name}`,
      description: `Privacy Policy for ${business.legalName}: what information we receive when you text, call or email us for a junk removal quote, and how we use it.`,
      path: "/privacy",
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text={`How ${business.name} handles your information.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="prose-muted mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            This privacy policy explains how {business.legalName} ("
            {business.name}") collects, uses, and protects information you
            provide through this website.
          </p>
          <Block title="Information We Collect">
            This website has no forms. When you text, call or email us for a
            quote, we receive what you choose to send, such as your name, phone
            number, email address, service location, and photos or details of
            the items or space you want cleared. Text messages are sent and
            received through your own phone carrier and messaging app. We use
            only what we need to respond and schedule service.
          </Block>
          <Block title="How We Use Information">
            We use the information you share to respond to quote requests,
            schedule service, and communicate with you about your project. We do
            not sell your information.
          </Block>
          <Block title="Cookies & Analytics">
            This website does not currently use advertising or analytics
            trackers. If that changes, this policy will be updated.
          </Block>
          <Block title="Your Choices">
            You may decline to provide information, though that may limit our
            ability to provide a quote or schedule service. Contact us to
            request updates or removal of your information.
          </Block>
          <Block title="Contact">
            Questions about this policy? Call us at{" "}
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
