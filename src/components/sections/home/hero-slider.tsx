"use client";

import { useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LoopVideo } from "@/components/ui/loop-video";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

interface Slide {
  name: string;
  /**
   * The film: its width divided by its height, its length (the slide stays for one full play),
   * and how tall and wide it may be on a large screen so that it clears the words, the menu and the arrows.
   */
  film: { name: string; ratio: number; seconds: number; height: string; width: string; inset?: boolean };
  /** Wall behind the film: a file name in /public/images/art. */
  wall: string;
  /** Used in place of the video when set. */
  photo?: ImageAsset | null;
  content: ReactNode;
}

const roundButton =
  "flex h-12 w-12 items-center justify-center rounded-full border border-transparent bg-white text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-white";

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  /** Slides move on by themselves, when the bar above their name is full, until the visitor picks one. */
  const [auto, setAuto] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const show = (index: number) => {
    setAuto(false);
    setCurrent((index + slides.length) % slides.length);
  };

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="relative -mt-[calc(4rem+1px)] grid min-h-[50rem] overflow-hidden bg-surface-strong lg:-mt-[calc(4.5rem+1px)] lg:min-h-[min(42rem,calc(100svh-4.25rem))]"
      onFocus={() => setAuto(false)}
      onTouchStart={(event) => {
        touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return;
        const dx = event.changedTouches[0].clientX - touchStart.current.x;
        const dy = event.changedTouches[0].clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((slide, index) => {
        const active = index === current;
        return (
          <div
            key={slide.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${slide.name}`}
            inert={!active}
            style={{ backgroundImage: `url("/images/art/${slide.wall}.webp")` }}
            className={cn(
              "studio-wall relative col-start-1 row-start-1 flex transition-opacity duration-700 motion-reduce:duration-0",
              active ? "z-10 opacity-100" : "z-0 opacity-0"
            )}
          >
            {/* Small screens: the film sits under the words. Large screens: beside them. */}
            {slide.photo ? (
              <>
                <Image src={slide.photo.src} alt={slide.photo.alt} fill priority sizes="100vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-white/75" />
              </>
            ) : (
              <LoopVideo
                name={slide.film.name}
                still={`${slide.film.name}-still`}
                playing={active && playing}
                shown={active}
                // The next film is fetched while this one plays, so it can start at once.
                preload={active || (auto && index === (current + 1) % slides.length) ? "auto" : "none"}
                style={
                  {
                    "--ratio": slide.film.ratio,
                    "--tall": slide.film.height,
                    "--wide": slide.film.width,
                    aspectRatio: slide.film.ratio,
                  } as CSSProperties
                }
                className={cn(
                  "film-on-page absolute bottom-[6.25rem] max-sm:inset-x-0 max-sm:mx-auto max-sm:w-[min(100%,calc(var(--ratio)*18rem))]",
                  "sm:bottom-24 sm:h-[19rem]",
                  "lg:bottom-auto lg:top-[51%] lg:h-auto lg:w-[min(var(--wide),calc(var(--ratio)*var(--tall)))] lg:-translate-y-1/2",
                  // A film that fades out on both sides may stand clear of the edge.
                  slide.film.inset
                    ? "sm:right-[4vw] lg:top-[48%] [@media(min-width:1180px)_and_(max-height:700px)]:right-[14vw]"
                    : "sm:right-0"
                )}
              />
            )}
            <Container className="relative flex flex-col pt-28 lg:justify-center lg:pb-24 lg:pt-28">
              <div className="lg:max-w-[45%]">{slide.content}</div>
            </Container>
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        {/* On small screens the controls keep clear of the chat and WhatsApp buttons on the right. */}
        <Container className="flex items-center gap-3 pb-6 max-sm:flex-row-reverse max-sm:justify-end sm:justify-between sm:gap-6 sm:pb-8">
          <div className="pointer-events-auto flex gap-3 sm:gap-8">
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                aria-current={index === current ? "true" : undefined}
                onClick={() => show(index)}
                className={cn(
                  "relative border-t-2 border-foreground/20 pb-2 pt-3 text-left text-sm font-medium transition-colors sm:min-w-32",
                  index === current ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                )}
              >
                {index === current ? (
                  <span
                    aria-hidden="true"
                    className={cn("absolute -top-0.5 left-0 h-0.5 bg-foreground", auto ? "slide-progress" : "w-full")}
                    style={{ animationDuration: `${slide.film.seconds}s`, animationPlayState: playing ? "running" : "paused" }}
                    onAnimationEnd={() => setCurrent((index + 1) % slides.length)}
                  />
                ) : null}
                {slide.name}
              </button>
            ))}
          </div>
          <div className="pointer-events-auto flex gap-2 sm:max-lg:mr-14 lg:max-xl:mr-6">
            <button
              type="button"
              aria-label={playing ? "Pause animation" : "Play animation"}
              onClick={() => setPlaying((value) => !value)}
              className={cn(roundButton, "max-sm:h-10 max-sm:w-10")}
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button type="button" aria-label="Previous slide" onClick={() => show(current - 1)} className={cn(roundButton, "max-sm:hidden")}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next slide" onClick={() => show(current + 1)} className={cn(roundButton, "max-sm:hidden")}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </div>
    </section>
  );
}
