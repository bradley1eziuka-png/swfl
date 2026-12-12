import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { business, reviews } from "@/lib/business";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { SmsLink } from "@/components/sms-link";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-3">
            <Link
              to="/"
              className="flex items-center gap-2.5"
              aria-label={`${business.name} home`}
            >
              <img
                src="/images/swfl-service-solutions-logo-light.webp"
                alt={business.name}
                width={1000}
                height={308}
                loading="lazy"
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              SWFL Service Solutions provides locally owned, licensed and
              insured junk removal, debris hauling, appliance removal, and
              property cleanouts in Naples and throughout Southwest Florida.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <Phone className="h-4 w-4 text-accent-soft" strokeWidth={2.4} />
              <a
                href={business.phoneHref}
                className="text-primary-foreground hover:text-accent-soft transition-colors"
              >
                {business.phone}
              </a>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-accent-soft" strokeWidth={2.4} />
              <a
                href={business.emailHref}
                className="text-primary-foreground/85 transition-colors hover:text-accent-soft"
              >
                {business.email}
              </a>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-primary-foreground/60">
              <MapPin
                className="h-3.5 w-3.5 text-accent-soft"
                strokeWidth={2.4}
              />
              Serving {business.serviceAreas.join(", ")}, {business.state}
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent-soft"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Service Areas
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link
                  to="/service-areas"
                  className="text-sm font-semibold text-primary-foreground transition-colors hover:text-accent-soft"
                >
                  All Service Areas
                </Link>
              </li>
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    to="/service-areas/$slug"
                    params={{ slug: a.slug }}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent-soft"
                  >
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Company
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link
                  to="/how-it-works"
                  className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                >
                  Gallery
                </Link>
              </li>
              {reviews.length > 0 && (
                <li>
                  <Link
                    to="/reviews"
                    className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                  >
                    Reviews
                  </Link>
                </li>
              )}
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Legal
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-primary-foreground/80 hover:text-accent-soft transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
            <SmsLink className="btn-accent mt-5 inline-flex items-center justify-center px-4 py-2.5 text-sm">
              Text Us for a Quote
            </SmsLink>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <p>
            © {year} {business.legalName}. All rights reserved.
          </p>
          <p>
            Licensed & insured · Locally owned in Naples, FL ·{" "}
            <a
              href="https://getarclo.com"
              target="_blank"
              rel="noopener"
              className="underline-offset-4 transition-colors hover:text-primary-foreground hover:underline"
            >
              Website by Arclo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
