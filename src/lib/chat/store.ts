import { chatLimits, type ChatContact, type ChatEmailRequest, type ChatMessage } from "./types";

export interface StoredMessage extends ChatMessage {
  /** The topic an answer came from, so its link and next questions can be shown. */
  topic?: string;
  /** True when the visitor tapped a ready-made question instead of typing. */
  tapped?: boolean;
}

export interface ChatState {
  id: string;
  messages: StoredMessage[];
  contact: ChatContact | null;
  /** Show the form that asks how to reach the visitor. */
  askingForContact: boolean;
  /** How many of the visitor's messages have already been emailed. */
  emailed: number;
}

const STORAGE_KEY = "strata-chat";
const empty: ChatState = { id: "", messages: [], contact: null, askingForContact: false, emailed: 0 };

let state: ChatState | null = null;
const listeners = new Set<() => void>();

function load(): ChatState {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as ChatState | null;
    if (saved && Array.isArray(saved.messages)) return { ...empty, ...saved };
  } catch {}
  return empty;
}

/** The chat is kept for this browser tab only, so it survives moving between pages. */
export const chatStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get(): ChatState {
    state ??= load();
    return state;
  },
  getOnServer: (): ChatState => empty,
  set(change: Partial<ChatState>) {
    state = { ...chatStore.get(), ...change };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    listeners.forEach((listener) => listener());
  },
  add(message: Omit<StoredMessage, "at">) {
    const current = chatStore.get();
    chatStore.set({
      id: current.id || crypto.randomUUID(),
      messages: [...current.messages, { ...message, at: Date.now() }],
    });
  },
};

const visitorCount = (messages: ChatMessage[]) => messages.filter((message) => message.from === "visitor").length;

export const hasUnsentMessages = () => {
  const { messages, emailed } = chatStore.get();
  return visitorCount(messages) > emailed;
};

/**
 * Email the whole chat to the team. `keepalive` lets the request finish when the
 * visitor is closing the page.
 */
export async function emailChat({ website }: { website?: string } = {}): Promise<boolean> {
  const { id, messages, contact, emailed } = chatStore.get();
  if (!id || visitorCount(messages) === 0) return false;

  const body: ChatEmailRequest = {
    id,
    contact,
    page: window.location.pathname,
    messages: messages.slice(-chatLimits.messages).map(({ from, text, at }) => ({ from, text, at })),
    website,
  };

  // Counted before sending: a visitor who is leaving never sees the answer come back.
  chatStore.set({ emailed: visitorCount(messages) });
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    });
    if (response.ok) return true;
  } catch {}
  chatStore.set({ emailed });
  return false;
}
