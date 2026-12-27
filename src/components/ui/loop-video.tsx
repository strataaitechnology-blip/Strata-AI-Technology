"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A silent, looping background film with a still picture behind it.
 * It only plays while `playing` is true and it is on screen, and it stays on the
 * still picture for visitors who ask their device for reduced motion.
 */
export function LoopVideo({
  name,
  playing = true,
  priority = false,
  className,
}: {
  /** File name in /public/video, without the extension. */
  name: string;
  playing?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [playing]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload={priority ? "metadata" : "none"}
      poster={`/video/${name}.jpg`}
      aria-hidden="true"
      tabIndex={-1}
      className={cn("object-cover", className)}
    >
      <source src={`/video/${name}.webm`} type="video/webm" />
      <source src={`/video/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
