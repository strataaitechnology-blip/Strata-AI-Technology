"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * A silent, looping background film with a still picture behind it.
 * It only plays while `playing` is true and it is on screen, and it stays on the
 * still picture for visitors who ask their device for reduced motion.
 */
export function LoopVideo({
  name,
  playing = true,
  shown = true,
  preload = "none",
  still,
  className,
  style,
}: {
  /** File name in /public/video, without the extension. */
  name: string;
  playing?: boolean;
  /** The film goes back to its first frame each time this turns true, so a story is never joined halfway. */
  shown?: boolean;
  preload?: "none" | "metadata" | "auto";
  /** Another picture for visitors who prefer no motion, when the first frame says little by itself. */
  still?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !shown) return;
    if (still && window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.poster = `/video/${still}.jpg`;
    else if (video.currentTime > 0) video.currentTime = 0;
  }, [shown, still]);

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
      preload={preload}
      poster={`/video/${name}.jpg`}
      aria-hidden="true"
      tabIndex={-1}
      className={cn("object-cover", className)}
      style={style}
    >
      <source src={`/video/${name}.webm`} type="video/webm" />
      <source src={`/video/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
