import { chatTopics, type ChatTopic } from "@/data/chat";

/** Lower case, no punctuation, and "you're" and "youre" treated alike. */
function clean(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

interface Term {
  pattern: RegExp;
  weight: number;
}

const topics = chatTopics.map((topic) => ({
  topic,
  terms: topic.words.map((word): Term => {
    const open = word.endsWith("*");
    const hint = word.startsWith("~");
    const base = clean(word.replace(/^~|\*$/g, ""));
    const wordCount = base.split(" ").length;
    return {
      pattern: new RegExp(`(?:^| )${base}${open ? "\\p{L}*" : ""}(?= |$)`, "u"),
      // A phrase says more about what somebody means than one word does.
      weight: hint ? 1 : wordCount === 1 ? (base.length <= 3 ? 1.5 : 2) : 1 + wordCount * 1.5,
    };
  }),
}));

/** The company's own name must not count as a question about AI or technology. */
const companyName = /\bstrata( ai)?( technolog(y|ies))?\b/g;

/** Find the best answer for what the visitor typed, or null when nothing fits. */
export function findTopic(message: string): ChatTopic | null {
  const text = clean(message).replace(companyName, " ").replace(/\s+/g, " ").trim();
  if (!text) return null;

  let best: { topic: ChatTopic; score: number } | null = null;
  let smallTalk: ChatTopic | null = null;

  for (const { topic, terms } of topics) {
    let score = 0;
    for (const term of terms) if (term.pattern.test(text)) score += term.weight;
    if (score === 0) continue;
    if (topic.smallTalk) {
      smallTalk ??= topic;
    } else if (!best || score > best.score) {
      best = { topic, score };
    }
  }

  if (best) return best.topic;
  // "ok can you do my taxes" is not small talk, so only short messages count.
  return smallTalk && text.split(" ").length <= 6 ? smallTalk : null;
}

export function getTopic(id: string): ChatTopic | undefined {
  return chatTopics.find((topic) => topic.id === id);
}

const emailPattern = /[^\s@,;<>()]+@[^\s@,;<>()]+\.[^\s@,;<>().]{2,}/;
const phonePattern = /\+?\d[\d\s().-]{8,18}\d/;

/** An email address or phone number typed into an ordinary message. */
export function findReach(message: string): string | null {
  const email = message.match(emailPattern)?.[0];
  if (email) return email;
  const phone = message.match(phonePattern)?.[0]?.trim();
  return phone && phone.replace(/\D/g, "").length >= 10 ? phone : null;
}

export function isReach(value: string): boolean {
  const text = value.trim();
  const digits = text.replace(/\D/g, "").length;
  return (
    text.length <= 254 &&
    (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text) || (/^[+()\d\s.-]+$/.test(text) && digits >= 7 && digits <= 15))
  );
}
