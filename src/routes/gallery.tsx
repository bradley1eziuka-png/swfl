import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { images, type Photo } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { BeforeAfter } from "@/components/before-after";
import { WorkVideo } from "@/components/video-section";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead({
      title: `Project Gallery | ${business.name} Junk Removal`,
      description: `See real junk removal, debris removal, appliance removal and cleanout projects completed by ${business.name} in Southwest Florida.`,
      path: "/gallery",
      image: images.debrisBefore.src,
    }),
  component: Gallery,
});

// Individual project photos (no before/after claim). Natural aspect ratios.
const projectPhotos: { photo: Photo; label: string }[] = [
  { photo: images.hotTub, label: "Hot Tub Removal" },
  { photo: images.hotTubPit, label: "Hot Tub Removed" },
  { photo: images.appliance, label: "Appliance Removal" },
  { photo: images.dumpster, label: "Property Cleanup" },
];

function Gallery() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Our Work"
        title="From Cluttered to Clear"
        text={`Real projects completed by ${business.name}.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] space-y-12 px-4 lg:px-8">
          <Reveal className="mx-auto max-w-4xl">
            <BeforeAfter
              before={images.debrisBefore}
              after={images.debrisAfter}
            />
            <p className="mt-3 text-center text-sm font-semibold text-foreground">
              Debris Removal
            </p>
          </Reveal>
          <Reveal className="mx-auto max-w-4xl">
            <BeforeAfter
              before={images.garageBefore}
              after={images.garageAfter}
              afterLabel="Final Cleanup"
            />
            <p className="mt-3 text-center text-sm font-semibold text-foreground">
              Garage Cleanout
            </p>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Project Photos
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              More Recent Projects
            </h2>
          </Reveal>
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {projectPhotos.map((g, i) => (
              <Reveal
                key={g.photo.src}
                delay={i * 70}
                className="mb-5 break-inside-avoid"
              >
                <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <img
                    src={g.photo.src}
                    width={g.photo.width}
                    height={g.photo.height}
                    alt={g.photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                  <figcaption className="px-5 py-4 font-display text-sm font-bold text-foreground">
                    {g.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              On the Job
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              See Our Work in Action
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Take a look at real junk removal and cleanout projects completed
              by {business.name}.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-8">
            <WorkVideo />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
