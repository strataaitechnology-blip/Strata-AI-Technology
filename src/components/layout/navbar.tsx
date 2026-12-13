"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { mainNav, primaryCta } from "@/data/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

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

function DesktopItem({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const active = isActivePath(pathname, item.href);
  const hasChildren = Boolean(item.children?.length);

  return (
    <li
      className="relative"
      onMouseEnter={() => hasChildren && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {hasChildren ? (
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          className={cn(
            "relative inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-sm transition-all duration-200 cursor-pointer lg:px-3",
            active
              ? "font-semibold text-accent-text bg-accent-soft"
              : "font-medium text-muted hover:text-foreground hover:bg-surface"
          )}
          onClick={() => setOpen((value) => !value)}
        >
          {item.label}
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
        </button>
      ) : (
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={cn(
            "relative inline-flex h-9 items-center whitespace-nowrap rounded-lg px-2.5 text-sm transition-all duration-200 cursor-pointer lg:px-3",
            active
              ? "font-semibold text-accent-text bg-accent-soft"
              : "font-medium text-muted hover:text-foreground hover:bg-surface"
          )}
        >
          {item.label}
        </Link>
      )}

      {hasChildren ? (
        <AnimatePresence>
          {open ? (
            <m.ul
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.16 }}
              className="absolute left-0 top-full z-50 min-w-56 rounded-xl border border-border bg-card py-2 shadow-panel"
            >
              {item.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className={cn(
                      "block px-4 py-2 text-sm transition-colors hover:bg-accent-soft hover:text-accent-text",
                      isActivePath(pathname, child.href)
                        ? "font-semibold text-accent-text"
                        : "text-muted"
                    )}
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </m.ul>
          ) : null}
        </AnimatePresence>
      ) : null}
    </li>
  );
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
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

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
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => desktop.matches && setOpenPath(null);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  useEffect(() => {
    setMobileServicesOpen(false);
  }, [pathname]);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-300",
        solid
          ? "border-b border-border bg-[var(--header-bg)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
      suppressHydrationWarning
    >
      <Container
        className={cn(
          "flex items-center justify-between gap-6 transition-[height] duration-300",
          scrolled ? "h-16" : "h-16 lg:h-[4.5rem]"
        )}
      >
        <Logo
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.history.replaceState(null, "", "/");
              setOpenPath(null);
            }
          }}
        />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => (
              <DesktopItem
                key={item.label}
                item={item}
                pathname={pathname}
                onNavigate={() => setOpenPath(null)}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ButtonLink href={primaryCta.href} size="sm" className="max-lg:hidden">
            {primaryCta.label}
          </ButtonLink>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath(open ? null : pathname)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border-strong text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
          >
            <Container className="flex min-h-full flex-col pb-10 pt-6">
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {mainNav.map((item) => {
                    const active = isActivePath(pathname, item.href);
                    if (item.children?.length) {
                      return (
                        <li key={item.label}>
                          <button
                            type="button"
                            aria-expanded={mobileServicesOpen}
                            onClick={() => setMobileServicesOpen((value) => !value)}
                            className={cn(
                              "flex min-h-12 w-full items-center justify-between border-b border-border py-3 text-lg font-medium tracking-tight",
                              active ? "text-accent-text font-bold" : "text-foreground"
                            )}
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                mobileServicesOpen && "rotate-180"
                              )}
                            />
                          </button>
                          {mobileServicesOpen ? (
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
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenPath(null)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center justify-between border-b border-border py-3 text-lg font-medium tracking-tight cursor-pointer",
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
                  className="w-full justify-center"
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
