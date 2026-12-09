import type { Photo } from "@/lib/images";

// True side-by-side before/after layout. Both photos show fully so the
// transformation reads at a glance. Only use for photos of the same project
// where the sequence is known.
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
}: {
  before: Photo;
  after: Photo;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-secondary shadow-[0_18px_50px_-28px_rgba(0,0,0,0.35)] md:grid-cols-2">
      <figure className="relative aspect-[4/3] overflow-hidden bg-secondary md:border-r md:border-border">
        <img
          src={before.src}
          width={before.width}
          height={before.height}
          alt={before.alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: before.position }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-foreground/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-background backdrop-blur">
          {beforeLabel}
        </span>
      </figure>
      <figure className="relative aspect-[4/3] overflow-hidden border-t border-border bg-secondary md:border-t-0">
        <img
          src={after.src}
          width={after.width}
          height={after.height}
          alt={after.alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: after.position }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
          {afterLabel}
        </span>
      </figure>
    </div>
  );
}
