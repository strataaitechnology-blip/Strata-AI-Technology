"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { barNav, mainNav, primaryCta } from "@/data/navigation";
import { cn } from "@/lib/utils";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const getScrolled = () => window.scrollY > 12;
const getServerScrolled = () => false;

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolled,
    getServerScrolled
  );

  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-300",
        solid
          ? cn("border-b border-border backdrop-blur-xl", open ? "bg-background" : "bg-[var(--header-bg)]")
          : "force-dark border-b border-white/15 !bg-transparent"
      )}
      suppressHydrationWarning
    >
      <Container
        className={cn(
          "flex items-center justify-between gap-6 transition-[height] duration-300",
          scrolled ? "h-16" : "h-16 lg:h-[4.5rem]"
        )}
      >
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath(open ? null : pathname)}
            className="flex h-11 w-11 items-center justify-center -ml-2 rounded-md text-foreground transition-colors hover:bg-black/5"
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        <Logo
          variant={solid ? "light" : "dark"}
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.history.replaceState(null, "", "/");
              setOpenPath(null);
            }
          }}
        />

        </div>

        <nav aria-label="Primary" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-8">
            {barNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className="py-2 text-[0.95rem] font-medium text-foreground decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ButtonLink href={primaryCta.href} size="sm" className={cn("max-sm:hidden", !solid && "!bg-white !text-[#0a192f] hover:!bg-slate-200")}>
            {primaryCta.label}
          </ButtonLink>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <m.div
            id="site-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background"
          >
            <Container className="flex min-h-full flex-col pb-10 pt-6">
              <nav aria-label="All pages">
                <ul className="gap-x-16 lg:columns-2">
                  {mainNav.map((item) => {
                    const active = isActivePath(pathname, item.href);
                    if (item.children?.length) {
                      return (
                        <li key={item.label} className="break-inside-avoid">
                          <button
                            type="button"
                            aria-expanded={servicesOpen}
                            onClick={() => setServicesOpen((value) => !value)}
                            className={cn(
                              "flex min-h-12 w-full items-center justify-between border-b border-border py-3 text-lg font-medium lg:py-4 lg:text-2xl tracking-tight",
                              active ? "text-accent-text font-bold" : "text-foreground"
                            )}
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                servicesOpen && "rotate-180"
                              )}
                            />
                          </button>
                          {servicesOpen ? (
                            <ul className="mb-2 ml-3 border-l border-border pl-4">
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setOpenPath(null)}
                                    className={cn(
                                      "flex min-h-11 items-center text-base",
                                      isActivePath(pathname, child.href)
                                        ? "font-semibold text-accent-text"
                                        : "text-muted"
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      );
                    }

                    return (
                      <li key={item.label} className="break-inside-avoid">
                        <Link
                          href={item.href}
                          onClick={() => setOpenPath(null)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center justify-between border-b border-border py-3 text-lg font-medium lg:py-4 lg:text-2xl tracking-tight cursor-pointer",
                            active ? "text-accent-text font-bold" : "text-foreground"
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8 flex flex-col gap-4">
                <ButtonLink
                  href={primaryCta.href}
                  onClick={() => setOpenPath(null)}
                  size="lg"
                  className="w-full justify-center sm:w-auto sm:self-start"
                >
                  {primaryCta.label}
                </ButtonLink>
              </div>
            </Container>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
