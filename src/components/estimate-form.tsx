import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  AlertTriangle,
  Phone,
  Mail,
} from "lucide-react";
import { business, formEndpoint } from "@/lib/business";
import { services } from "@/lib/services";

const whatOptions = [...services.map((s) => s.title), "Other"];

interface EstimateFormProps {
  variant?: "hero" | "inline";
  title?: string;
  subtitle?: string;
  defaultWhat?: string;
}

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";
type Values = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = {
  name: "",
  phone: "",
  email: "",
  service: "",
  location: "",
  details: "",
};

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (v.phone.replace(/\D/g, "").length < 10)
    e.phone = "Please enter a valid 10-digit phone number.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Please enter a valid email address or leave it blank.";
  if (!v.service) e.service = "Please choose a service.";
  if (!v.location.trim()) e.location = "Please enter your ZIP code or city.";
  return e;
}

export function EstimateForm({
  variant = "inline",
  title = "Get a Free Quote",
  subtitle = "Tell us what you need removed for a free, no-obligation quote.",
  defaultWhat,
}: EstimateFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState<Values>({
    ...empty,
    service: defaultWhat ?? "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [honeypot, setHoneypot] = useState("");

  const set = (k: keyof Values) => (ev: { target: { value: string } }) =>
    setValues((p) => ({ ...p, [k]: ev.target.value }));

  const mailto = () => {
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.email ? `Email: ${values.email}` : "",
      `Service needed: ${values.service}`,
      `ZIP / location: ${values.location}`,
      `Details: ${values.details}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `${business.emailHref}?subject=${encodeURIComponent("Free quote request")}&body=${encodeURIComponent(body)}`;
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`est-${first}-${variant}`)?.focus();
      return;
    }
    if (honeypot) return; // bot
    // No endpoint configured yet: never fake success, never discard silently.
    if (!formEndpoint) {
      setStatus("unconfigured");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...values, _subject: "New quote request" }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const shell = [
    "rounded-2xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
    variant === "hero" ? "p-6 lg:p-7" : "p-7 lg:p-9",
  ].join(" ");

  if (status === "success") {
    return (
      <div
        role="status"
        className={`${shell} flex flex-col items-center text-center`}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
          <CheckCircle2 className="h-8 w-8" strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
          Request received!
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thanks for reaching out. {business.name} will follow up with you
          shortly about your free quote.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setValues({ ...empty, service: defaultWhat ?? "" });
          }}
          className="mt-5 text-sm font-semibold text-accent hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  if (status === "unconfigured" || status === "error") {
    return (
      <div role="alert" className={shell}>
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700">
            <AlertTriangle className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-foreground">
              {status === "error"
                ? "We couldn't send your request"
                : "Online requests aren't available just yet"}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Your request has <strong>not</strong> been sent. Please call or
              email us directly and we'll get you a free quote.
            </p>
          </div>
        </div>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          <a
            href={business.phoneHref}
            className="btn-accent flex items-center justify-center gap-2 px-4 py-3 text-sm"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} /> Call{" "}
            {business.phone}
          </a>
          <a
            href={mailto()}
            className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-bold text-foreground hover:bg-secondary"
          >
            <Mail className="h-4 w-4 text-accent" strokeWidth={2.4} /> Email us
            your details
          </a>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-semibold text-accent hover:underline"
        >
          Back to the form
        </button>
      </div>
    );
  }

  const id = (k: string) => `est-${k}-${variant}`;
  const hero = variant === "hero";
  const Heading = hero ? "h2" : "h3";
  // In the hero the location, details and submit rows span both columns.
  const full = hero ? "sm:col-span-2" : undefined;
  return (
    <div className={shell}>
      <div className={hero ? "mb-4" : "mb-5"}>
        <Heading className="font-display text-xl font-bold text-foreground sm:text-2xl">
          {title}
        </Heading>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      </div>
      <form
        onSubmit={onSubmit}
        noValidate
        className={`grid grid-cols-1 ${hero ? "gap-3 sm:grid-cols-2" : "gap-3.5"}`}
      >
        <Field label="Full Name" id={id("name")} error={errors.name} required>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id("name")}-err` : undefined}
            className={inputClass}
          />
        </Field>
        <Field
          label="Phone Number"
          id={id("phone")}
          error={errors.phone}
          required
        >
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(239) 555-0123"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id("phone")}-err` : undefined}
            className={inputClass}
          />
        </Field>
        <Field
          label="Email Address"
          id={id("email")}
          error={errors.email}
          optional
        >
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id("email")}-err` : undefined}
            className={inputClass}
          />
        </Field>
        <Field
          label="Service Needed"
          id={id("service")}
          error={errors.service}
          required
        >
          <select
            id={id("service")}
            name="service"
            value={values.service}
            onChange={set("service")}
            aria-invalid={!!errors.service}
            aria-describedby={
              errors.service ? `${id("service")}-err` : undefined
            }
            className={[inputClass, "appearance-none bg-card"].join(" ")}
          >
            <option value="" disabled>
              Select a service…
            </option>
            {whatOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field
          className={full}
          label="ZIP Code or Service Location"
          id={id("location")}
          error={errors.location}
          required
        >
          <input
            id={id("location")}
            name="location"
            type="text"
            autoComplete="postal-code"
            placeholder="34102 or Naples"
            value={values.location}
            onChange={set("location")}
            aria-invalid={!!errors.location}
            aria-describedby={
              errors.location ? `${id("location")}-err` : undefined
            }
            className={inputClass}
          />
        </Field>
        <Field
          label="Project Details"
          id={id("details")}
          optional
          className={full}
        >
          <textarea
            id={id("details")}
            name="details"
            rows={hero ? 2 : 3}
            placeholder="What items or materials do you need removed?"
            value={values.details}
            onChange={set("details")}
            className={[inputClass, "resize-none"].join(" ")}
          />
        </Field>
        {/* Honeypot: hidden from people, filled by bots */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label>
            Leave this field empty
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`btn-accent mt-1 flex items-center justify-center gap-2 px-5 py-3 text-sm disabled:opacity-80 ${full ?? ""}`}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} />{" "}
              Sending…
            </>
          ) : (
            <>
              Get My Free Quote{" "}
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </>
          )}
        </button>
        <p
          className={`text-center text-[11px] leading-relaxed text-muted-foreground ${full ?? ""}`}
        >
          Free estimates. No obligation.
        </p>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-destructive";

function Field({
  label,
  id,
  required,
  optional,
  error,
  className,
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  optional?: boolean;
  error?: string | undefined;
  className?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13px] font-semibold text-foreground"
      >
        {label}
        {required && (
          <span className="ml-1 text-accent" aria-hidden>
            *
          </span>
        )}
        {optional && (
          <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-err`}
          role="alert"
          className="mt-1 text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
