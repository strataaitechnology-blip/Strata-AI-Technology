"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** The STRATA 3D S mark used for loading states and compact placements. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-icon.png"
      alt=""
      width={32}
      height={32}
      className={cn("h-8 w-8 shrink-0 rounded-[22%]", className)}
    />
  );
}

interface LogoProps {
  className?: string;
  /** Hide the "Technologies" part of the wordmark on the smallest screens. */
  compact?: boolean;
  /** Light mark for the header; dark mark for the navy footer. */
  variant?: "light" | "dark";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const assets = {
  light: {
    mark: { src: "/logo-s-light.png", width: 360, height: 270 },
    wordmark: { src: "/logo-strata-light.png", width: 586, height: 87 },
  },
  dark: {
    mark: { src: "/logo-s-dark.png", width: 370, height: 293 },
    wordmark: { src: "/logo-strata-dark.png", width: 576, height: 88 },
  },
} as const;

export function Logo({
  className,
  compact = true,
  variant = "light",
  onClick,
}: LogoProps) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (onClick) {
      onClick(e);
      return;
    }
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      const hero = document.getElementById("hero");
      if (hero) {
        hero.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      window.history.pushState(null, "", "/");
    }
  }

  const { mark, wordmark } = assets[variant];

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label="STRATA AI Technologies — home"
      className={cn("group inline-flex items-center gap-2 rounded-md", className)}
      suppressHydrationWarning
    >
      <Image
        src={mark.src}
        alt=""
        width={mark.width}
        height={mark.height}
        priority={variant === "light"}
        className="h-9 w-auto shrink-0 object-contain object-left"
      />
      <span className={cn("flex flex-col", variant === "dark" ? "w-max" : "min-w-0 justify-center")}>
        <Image
          src={wordmark.src}
          alt="STRATA"
          width={wordmark.width}
          height={wordmark.height}
          priority={variant === "light"}
          className={
            variant === "dark"
              ? "block h-[1.2rem] w-auto max-w-none shrink-0"
              : "h-[1.15rem] w-auto max-w-[148px] object-contain object-left sm:h-[1.25rem] sm:max-w-[168px]"
          }
        />
        {variant === "dark" ? (
          <span
            className={cn(
              "mt-1 flex w-full items-baseline font-display text-[0.58rem] font-semibold leading-none text-foreground sm:text-[0.62rem]",
              compact && "max-[380px]:hidden"
            )}
            aria-hidden="true"
          >
            <span className="mr-[0.35em] shrink-0 text-accent-text">AI</span>
            <span className="flex min-w-0 flex-1 justify-between">
              {Array.from("Technologies").map((letter, index) => (
                <span key={`${letter}-${index}`}>{letter}</span>
              ))}
            </span>
          </span>
        ) : (
          <span
            className={cn(
              "mt-1 whitespace-nowrap font-display text-[0.68rem] font-semibold leading-none tracking-[0.08em] text-foreground",
              compact && "max-[380px]:hidden"
            )}
          >
            <span className="text-accent-text">AI</span> Technologies
          </span>
        )}
      </span>
    </Link>
  );
}
