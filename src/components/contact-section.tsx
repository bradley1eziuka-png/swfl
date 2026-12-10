import { Link } from "@tanstack/react-router";
import {
  Camera,
  Clock,
  MapPin,
  MessageSquareText,
  Phone,
  Mail,
} from "lucide-react";
import type { ReactNode } from "react";
import { business } from "@/lib/business";
import { Reveal } from "@/components/reveal";
import { SmsLink } from "@/components/sms-link";

function InfoCard({
  icon: Icon,
  label,
  children,
  action,
}: {
  icon: typeof Phone;
  label: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 sm:p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
        <Icon className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
        <div className="mt-0.5 break-words text-base font-medium text-foreground">
          {children}
        </div>
      </div>
      {action}
    </div>
  );
}

const quoteSteps = [
  {
    title: "Take a Photo",
    text: "Snap a picture of what you need removed.",
  },
  {
    title: "Send Us a Text",
    text: "Include your photos, service location and any access or scheduling needs.",
  },
  {
    title: "Get Your Free Quote",
    text: "We'll discuss pricing and pickup availability.",
  },
];

/**
 * Contact block shared by the /contact page (heading="h1") and the homepage
 * (heading="h2"). Quote requests go through the SMS link, never a form.
 */
export function ContactSection({
  heading: H = "h2",
  id,
}: {
  heading?: "h1" | "h2";
  id?: string;
}) {
  return (
    <section id={id} className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Contact Us
          </span>
          <H className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Get Your Free Junk Removal Quote
          </H>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Need something hauled away? Text us a photo or give us a call for a
            free quote. Same-day removal is available when scheduling permits.
          </p>

          <div className="mt-8 space-y-3">
            <InfoCard
              icon={Phone}
              label="Call or Text Us"
              action={
                <SmsLink
                  aria-label={`Text ${business.name}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageSquareText
                    className="h-3.5 w-3.5"
                    strokeWidth={2.4}
                  />
                  Text
                </SmsLink>
              }
            >
              <a
                href={business.phoneHref}
                className="hover:text-accent"
                aria-label={`Call ${business.phone}`}
              >
                {business.phone}
              </a>
            </InfoCard>
            <InfoCard icon={Mail} label="Email">
              <a href={business.emailHref} className="hover:text-accent">
                {business.email}
              </a>
            </InfoCard>
            <InfoCard icon={Clock} label="Availability">
              Flexible Scheduling
              <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
                Same-day pickup when available.
              </span>
            </InfoCard>
            <InfoCard icon={MapPin} label="Service Area">
              <Link to="/service-areas" className="hover:text-accent">
                {business.serviceArea}
              </Link>
            </InfoCard>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_10px_40px_-28px_rgba(0,0,0,0.3)] sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
              <Camera className="h-6 w-6" strokeWidth={2.1} />
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-[1.7rem]">
              Text Us a Photo for a Free Quote
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Skip the paperwork. Getting a junk removal quote is as simple as
              sending a text.
            </p>
            <ol className="mt-6 space-y-4">
              {quoteSteps.map((s, i) => (
                <li key={s.title} className="flex gap-3.5">
                  <span
                    aria-hidden
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accent-foreground"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-[0.95rem] font-bold text-foreground">
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <SmsLink className="btn-accent mt-7 flex w-full items-center justify-center gap-2 px-6 py-4 text-sm">
              <MessageSquareText className="h-4 w-4" strokeWidth={2.6} /> Text
              Us for a Free Quote
            </SmsLink>
            <p className="mt-3 text-center text-sm font-bold text-foreground">
              <a href={business.phoneHref} className="hover:text-accent">
                {business.phone}
              </a>
            </p>
            <p className="mt-1 text-center text-xs font-medium text-muted-foreground">
              Free quotes • No obligation
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
