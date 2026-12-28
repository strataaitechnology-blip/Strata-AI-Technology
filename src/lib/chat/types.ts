export interface ChatMessage {
  from: "visitor" | "site";
  text: string;
  /** Milliseconds since 1970. */
  at: number;
}

export interface ChatContact {
  name: string;
  /** Email address or phone number. */
  reach: string;
}

export interface ChatEmailRequest {
  id: string;
  messages: ChatMessage[];
  contact: ChatContact | null;
  /** The page the visitor was on. */
  page: string;
  /** Hidden field that only automated senders fill in. */
  website?: string;
}

export const chatLimits = { messages: 80, visitorText: 1000, siteText: 1500, name: 80 } as const;
