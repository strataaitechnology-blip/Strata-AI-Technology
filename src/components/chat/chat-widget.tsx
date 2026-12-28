"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MessageSquareText, X } from "lucide-react";
import { chatStore, emailChat, hasUnsentMessages } from "@/lib/chat/store";
import { cn } from "@/lib/utils";

const loadPanel = () => import("./chat-panel").then((module) => module.ChatPanel);
const ChatPanel = dynamic(loadPanel, { ssr: false });

const NOTICE_KEY = "strata-chat-notice";
const NOTICE_AFTER_MS = 5_000;
const NOTICE_FOR_MS = 14_000;
/** A chat that has gone quiet is emailed even if the page is left open. */
const QUIET_AFTER_MS = 5 * 60_000;

function noticeWasShown(): boolean {
  try {
    return sessionStorage.getItem(NOTICE_KEY) !== null;
  } catch {
    return true;
  }
}

function rememberNotice() {
  try {
    sessionStorage.setItem(NOTICE_KEY, "1");
  } catch {}
}

/** The chat button above the WhatsApp logo, with a short notice the first time. */
export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const { messages } = useSyncExternalStore(chatStore.subscribe, chatStore.get, chatStore.getOnServer);

  const hidden = pathname.startsWith("/admin");
  // The contact page already asks people to write to us.
  const quiet = hidden || pathname === "/contact";

  useEffect(() => {
    if (quiet || open || noticeWasShown()) return;
    const show = window.setTimeout(() => {
      rememberNotice();
      setNotice(true);
      void loadPanel();
    }, NOTICE_AFTER_MS);
    return () => window.clearTimeout(show);
  }, [quiet, open]);

  useEffect(() => {
    if (!notice) return;
    const hide = window.setTimeout(() => setNotice(false), NOTICE_FOR_MS);
    return () => window.clearTimeout(hide);
  }, [notice]);

  // Email the chat when the visitor leaves, or when it has gone quiet.
  useEffect(() => {
    const send = () => {
      if (hasUnsentMessages()) void emailChat();
    };
    const onHidden = () => {
      // Phones often close a page in the background without telling it.
      if (document.visibilityState === "hidden" && window.matchMedia("(pointer: coarse)").matches) send();
    };
    window.addEventListener("pagehide", send);
    document.addEventListener("visibilitychange", onHidden);
    const quietTimer = messages.length > 0 ? window.setTimeout(send, QUIET_AFTER_MS) : undefined;
    return () => {
      window.removeEventListener("pagehide", send);
      document.removeEventListener("visibilitychange", onHidden);
      window.clearTimeout(quietTimer);
    };
  }, [messages.length]);

  const openChat = () => {
    rememberNotice();
    setNotice(false);
    setOpen(true);
  };

  const closeChat = useCallback(() => {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }, []);

  if (hidden) return null;

  return (
    <div className="print:hidden">
      {notice && !open ? (
        <div
          role="status"
          className="fixed bottom-[4.75rem] right-[4.75rem] z-30 flex max-w-[15rem] items-start rounded-lg border border-border bg-white shadow-[0_10px_30px_-10px_rgb(20_23_28/0.35)] sm:bottom-[5.25rem] sm:right-[5.25rem]"
        >
          <button type="button" onClick={openChat} className="cursor-pointer rounded-lg py-3 pl-4 pr-1 text-left">
            <span className="block text-sm font-semibold text-foreground">Have a question?</span>
            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
              Start a chat with us. Most answers take a few seconds.
            </span>
          </button>
          <button
            type="button"
            onClick={() => setNotice(false)}
            aria-label="Close this notice"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <button
        ref={launcher}
        type="button"
        onClick={open ? closeChat : openChat}
        onPointerEnter={() => void loadPanel()}
        aria-label={open ? "Close the chat" : "Open the chat"}
        aria-expanded={open}
        className="fixed bottom-[4.75rem] right-4 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_24px_-6px_rgb(20_23_28/0.45)] transition-transform hover:scale-105 sm:bottom-[5.25rem] sm:h-14 sm:w-14"
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageSquareText className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-cta transition-opacity",
            notice && !open ? "opacity-100" : "opacity-0"
          )}
        />
      </button>

      {open ? <ChatPanel onClose={closeChat} /> : null}
    </div>
  );
}
