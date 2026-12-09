import { useEffect, useRef } from "react";
import { video } from "@/lib/images";

// Silent, looping project video that starts automatically once it scrolls
// into view and pauses when it leaves. The video has no audio track, so
// browsers allow muted autoplay. Nothing is downloaded until it is visible,
// and it stays paused for visitors who prefer reduced motion (they can still
// press play with the native controls).
export function WorkVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true; // required for autoplay in all browsers
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-border bg-black shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)] ${className}`}
    >
      <video
        ref={ref}
        controls
        muted
        loop
        playsInline
        preload="none"
        poster={video.poster.src}
        width={video.width}
        height={video.height}
        className="block h-auto w-full"
        aria-label="Video of a junk removal cleanout project by SWFL Service Solutions"
      >
        <source src={video.src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
    </div>
  );
}
