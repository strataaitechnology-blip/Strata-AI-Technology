"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { m } from "framer-motion";
import { ArrowRight, SendHorizontal, X } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { chatCopy, openingQuestions } from "@/data/chat";
import { findReach, findTopic, getTopic, isReach } from "@/lib/chat/match";
import { chatStore, emailChat } from "@/lib/chat/store";
import { chatLimits } from "@/lib/chat/types";

const fieldClass =
  "w-full rounded-lg border border-border-strong bg-white px-3 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none sm:text-sm";

/** Answer a question the visitor typed or tapped. */
async function ask(text: string, tappedTopic?: string) {
  const question = text.trim().slice(0, chatLimits.visitorText);
  if (!question) return;
  chatStore.add({ from: "visitor", text: question, tapped: Boolean(tappedTopic) });

  // Somebody who types an email address or number wants a reply.
  const reach = tappedTopic ? null : findReach(question);
  if (reach) {
    const name = chatStore.get().contact?.name ?? "";
    chatStore.set({ contact: { name, reach }, askingForContact: false });
    const sent = await emailChat();
    chatStore.add({ from: "site", text: sent ? chatCopy.sent(name) : chatCopy.notSent });
    return;
  }

  const topic = tappedTopic ? getTopic(tappedTopic) : findTopic(question);
  const needsTeam = !topic || Boolean(topic.needsTeam);

  if (needsTeam && chatStore.get().contact) {
    chatStore.add({ from: "site", text: chatCopy.passedOn });
    return;
  }
  chatStore.add({ from: "site", text: topic?.answer ?? chatCopy.unknown, topic: topic?.id });
  chatStore.set({ askingForContact: needsTeam });
}

/** Keeps the panel above the on-screen keyboard on phones. */
function useKeyboardOffset() {
  const [space, setSpace] = useState<{ bottom: number; maxHeight: number } | null>(null);
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const update = () => {
      const covered = window.innerHeight - view.height - view.offsetTop;
      setSpace(covered > 80 ? { bottom: covered, maxHeight: view.height - 8 } : null);
    };
    view.addEventListener("resize", update);
    view.addEventListener("scroll", update);
    return () => {
      view.removeEventListener("resize", update);
      view.removeEventListener("scroll", update);
    };
  }, []);
  return space;
}

function ContactForm({ askWhatFor }: { askWhatFor: boolean }) {
  const id = useId();
  const [error, setError] = useState<"reach" | "sending" | null>(null);
  const [sending, setSending] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // On a short screen the message would otherwise push the button out of view.
  useEffect(() => {
    if (error) button.current?.scrollIntoView({ block: "nearest" });
  }, [error]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "").trim();
    const reach = read("reach");
    if (!isReach(reach)) {
      setError("reach");
      return;
    }

    setError(null);
    setSending(true);
    const name = read("name").slice(0, chatLimits.name);
    const note = read("note").slice(0, chatLimits.visitorText);
    if (note) chatStore.add({ from: "visitor", text: note });
    chatStore.set({ contact: { name, reach } });

    if (await emailChat({ website: read("website") })) {
      chatStore.add({ from: "site", text: chatCopy.sent(name) });
      chatStore.set({ askingForContact: false });
    } else {
      chatStore.set({ contact: null });
      setSending(false);
      setError("sending");
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3 rounded-lg border border-border-strong p-3.5">
      {askWhatFor ? (
        <div>
          <label htmlFor={`${id}-note`} className="mb-1 block text-[0.8125rem] font-medium">
            What is it about? (optional)
          </label>
          <textarea id={`${id}-note`} name="note" rows={2} maxLength={chatLimits.visitorText} className={`${fieldClass} resize-none py-2`} />
        </div>
      ) : null}
      <div>
        <label htmlFor={`${id}-name`} className="mb-1 block text-[0.8125rem] font-medium">
          Name (optional)
        </label>
        <input id={`${id}-name`} name="name" autoComplete="name" maxLength={chatLimits.name} className={`${fieldClass} h-10`} />
      </div>
      <div>
        <label htmlFor={`${id}-reach`} className="mb-1 block text-[0.8125rem] font-medium">
          Email or WhatsApp number
        </label>
        <input
          id={`${id}-reach`}
          name="reach"
          maxLength={254}
          autoComplete="email"
          aria-invalid={error === "reach"}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldClass} h-10`}
        />
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[0.8125rem] leading-snug text-danger">
          {error === "reach"
            ? "Enter an email address, or a number with its country code, such as +44 or +92."
            : chatCopy.notSent}
        </p>
      ) : null}
      <button
        ref={button}
        type="submit"
        disabled={sending}
        className="h-10 w-full cursor-pointer rounded-lg bg-cta text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover disabled:opacity-60"
      >
        {sending ? "Sending" : "Send to our team"}
      </button>
    </form>
  );
}

function Suggestions({ ids }: { ids: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Questions you can ask">
      {ids.map((id) => {
        const topic = getTopic(id);
        if (!topic?.question) return null;
        const question = topic.question;
        return (
          <li key={id}>
            <button
              type="button"
              onClick={() => void ask(question, id)}
              className="cursor-pointer rounded-lg border border-border-strong bg-white px-3 py-2 text-left text-[0.8125rem] font-medium leading-snug text-foreground transition-colors hover:border-accent hover:text-accent-text"
            >
              {question}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function ChatPanel({ onClose }: { onClose: () => void }) {
  const { messages, contact, askingForContact } = useSyncExternalStore(
    chatStore.subscribe,
    chatStore.get,
    chatStore.getOnServer
  );
  const [draft, setDraft] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const space = useKeyboardOffset();

  // Typing straight away is handy with a keyboard, but on a phone it would cover the questions.
  useEffect(() => {
    const target = window.matchMedia("(pointer: fine)").matches ? input.current : panel.current;
    target?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages.length, askingForContact, space]);

  const lastTopic = messages.length > 0 ? messages[messages.length - 1].topic : undefined;
  const waitingForReply = messages.length > 0 && messages[messages.length - 1].from === "visitor";
  const next =
    messages.length === 0
      ? openingQuestions
      : [...((lastTopic && getTopic(lastTopic)?.next) || []), ...(contact ? [] : ["person"])];
  const nothingTyped = messages.every((message) => message.from === "site" || message.tapped);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    void ask(draft);
    setDraft("");
  }

  return (
    <m.div
      ref={panel}
      role="dialog"
      aria-label="Chat"
      tabIndex={-1}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      style={space ?? undefined}
      className="fixed inset-x-0 bottom-0 z-[60] flex h-[min(40rem,88dvh)] flex-col overflow-hidden rounded-t-xl border border-border bg-white text-foreground shadow-[0_20px_60px_-15px_rgb(20_23_28/0.4)] outline-none sm:inset-x-auto sm:bottom-4 sm:right-[5.5rem] sm:h-[min(36rem,calc(100dvh-6rem))] sm:w-[23.5rem] sm:rounded-xl"
    >
      <div className="flex items-center gap-3 border-b border-border py-2.5 pl-4 pr-2">
        <LogoMark className="rounded-md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-tight">STRATA AI Technologies</p>
          <p className="text-[0.8125rem] leading-snug text-muted">Quick answers to common questions</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the chat"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-surface-strong hover:text-foreground"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div ref={log} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-[0.9375rem] leading-relaxed">
        <div role="log" aria-live="polite" className="space-y-3">
          <p className="mr-6 w-fit rounded-lg bg-surface-strong px-3.5 py-2.5">{chatCopy.opening}</p>
          {messages.map((message, index) => {
            const link = message.topic ? getTopic(message.topic)?.link : undefined;
            return message.from === "visitor" ? (
              <p
                key={index}
                className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-lg bg-primary px-3.5 py-2.5 text-white"
              >
                <span className="sr-only">You: </span>
                {message.text}
              </p>
            ) : (
              <div key={index} className="mr-6 w-fit break-words rounded-lg bg-surface-strong px-3.5 py-2.5">
                <p>{message.text}</p>
                {link ? (
                  <Link
                    href={link.href}
                    className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            );
          })}
          {waitingForReply && !askingForContact ? <p className="text-sm text-muted">Sending to our team</p> : null}
        </div>
        {askingForContact ? (
          <ContactForm askWhatFor={nothingTyped} />
        ) : waitingForReply ? null : (
          <Suggestions ids={next} />
        )}
      </div>

      <div className="border-t border-border px-3 pb-3 pt-3">
        <form onSubmit={submit} className="flex gap-2">
          <label htmlFor="chat-question" className="sr-only">
            Your question
          </label>
          <input
            ref={input}
            id="chat-question"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={chatLimits.visitorText}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Type your question"
            className={`${fieldClass} h-11`}
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-cta text-cta-foreground transition-colors hover:bg-cta-hover"
          >
            <SendHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
        <p className="mt-2 text-xs leading-snug text-muted">
          Answers are automatic. This chat is emailed to our team.{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
            Privacy
          </Link>
        </p>
      </div>
    </m.div>
  );
}
