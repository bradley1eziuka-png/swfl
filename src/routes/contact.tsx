import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { ContactSection } from "@/components/contact-section";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: `Contact ${business.name} | Free Junk Removal Quote in Naples, FL`,
      description: `Text a photo to ${business.name} for a free junk removal quote in Naples and Southwest Florida. Same-day pickup when available. Or call ${business.phone}.`,
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="overflow-x-hidden">
      <ContactSection heading="h1" />
    </div>
  );
}
