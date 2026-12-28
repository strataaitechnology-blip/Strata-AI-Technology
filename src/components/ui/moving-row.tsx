"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/container";

interface MovingRowProps {
  /** Left side of the header line, usually the section heading. */
  heading: ReactNode;
  /** Right side of the header line, usually a "see all" link. */
  link?: ReactNode;
  /** What is moving, for the pause button: "articles", "projects". */
  name: string;
  children: ReactNode;
}

const secondsPerCard = 9;

/**
 * A row of pictures that glides to the left without stopping. It holds still under the mouse so a
 * card can be clicked, can be dragged or swiped, and has a pause button. Visitors who have asked
 * their device for less motion get an ordinary row they can scroll.
 */
export function MovingRow({ heading, link, name, children }: MovingRowProps) {
  const cards = Children.toArray(children);
  // Enough repeats to cover a very wide screen while the first set slides out.
  const copies = Math.max(2, Math.ceil(20 / cards.length));
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    node.querySelectorAll<HTMLAnchorElement>("[data-copy] a").forEach((a) => (a.tabIndex = -1));
    // Cards waiting outside the row are clipped, so the browser would not load their pictures in time.
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        nearby.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    const visible = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    nearby.observe(node);
    visible.observe(node);
    return () => {
      nearby.disconnect();
      visible.disconnect();
    };
  }, []);

  function onPointerMove(event: PointerEvent) {
    const start = drag.current;
    const animation = track.current?.getAnimations()[0];
    if (!start || !track.current || !animation) return;
    const dx = event.clientX - start.x;
    if (!start.moved && Math.abs(dx) < 6) return;
    if (!start.moved) {
      start.moved = true;
      frame.current?.setPointerCapture(event.pointerId);
    }
    const total = cards.length * secondsPerCard * 1000;
    const setWidth = track.current.scrollWidth / copies;
    const now = Number(animation.currentTime ?? 0) - (dx / setWidth) * total;
    animation.currentTime = ((now % total) + total) % total;
    start.x = event.clientX;
  }

  return (
    <>
      <Container className="flex items-center justify-between gap-6">
        {heading}
        <div className="flex shrink-0 items-center gap-4">
          {link}
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? `Start moving the ${name}` : `Pause the moving ${name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong text-foreground transition-colors hover:border-foreground motion-reduce:hidden"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>
      <div
        ref={frame}
        className="moving-row-frame mt-6"
        onPointerDown={(event) => {
          if (event.button === 0) drag.current = { x: event.clientX, moved: false };
        }}
        onPointerMove={onPointerMove}
        onPointerUp={() => {
          // Kept until the click that follows, so letting go of a drag does not open a card.
          window.setTimeout(() => (drag.current = null), 0);
        }}
        onPointerCancel={() => (drag.current = null)}
        onClickCapture={(event) => {
          if (drag.current?.moved) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onDragStart={(event) => event.preventDefault()}
        onBlur={() => frame.current?.scrollTo({ left: 0 })}
      >
        <div
          ref={track}
          data-running={inView && !paused}
          className="moving-row"
          style={{ "--copies": copies, animationDuration: `${cards.length * secondsPerCard}s` } as CSSProperties}
        >
          {Array.from({ length: copies }, (_, copy) => (
            <ul key={copy} data-copy={copy > 0 ? "" : undefined} aria-hidden={copy > 0 || undefined} className="flex shrink-0">
              {cards.map((card, index) => (
                <li key={index} className="shrink-0 pr-4 sm:pr-5">
                  {card}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
