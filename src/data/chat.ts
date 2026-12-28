import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faqs";
import { islamabadPage, ukPage } from "@/data/places";

/**
 * What the chat on the website can answer.
 *
 * Answers come from the site's own pages, so change the wording there first.
 * `words` are what a visitor might type. A phrase counts for more than a single
 * word, "word*" matches anything that starts that way, and "~word" is only a hint.
 * Roman Urdu is included because many visitors from Pakistan type it.
 */
export interface ChatTopic {
  id: string;
  /** Shown as a question the visitor can tap. */
  question?: string;
  answer: string;
  link?: { label: string; href: string };
  words: string[];
  /** Questions to offer next, by id. */
  next?: string[];
  /** Ask for contact details after the answer, because a person has to deal with it. */
  needsTeam?: boolean;
  /** Greetings and thanks only win when nothing else in the message matches. */
  smallTalk?: boolean;
}

function faq(id: string): string {
  const found = faqs.find((item) => item.id === id);
  if (!found) throw new Error(`Chat answer refers to a missing FAQ: ${id}`);
  return found.answer;
}

function placeAnswer(page: typeof ukPage, question: string): string {
  const found = page.questions.find((item) => item.question === question);
  if (!found) throw new Error(`Chat answer refers to a missing question: ${question}`);
  return found.answer;
}

const { email, whatsapp } = siteConfig.contact;
const whatsappNumber = `+${whatsapp}`;

export const chatTopics: ChatTopic[] = [
  {
    id: "services",
    question: "What can you build for me?",
    answer:
      "Websites, iPhone and Android apps, business software, automation and AI tools. You can hire us for one project, or to design and build a complete system.",
    link: { label: "Our services", href: "/services" },
    words: [
      "what can you build", "what do you build", "what can build", "what do you do", "what can you do", "what do you offer", "what do you provide",
      "your services", "services", "service", "specialise", "specialize", "expertise", "kya karte", "kia karte",
    ],
    next: ["pricing", "timeline", "work"],
  },
  {
    id: "pricing",
    question: "How much does it cost?",
    answer: placeAnswer(islamabadPage, "How much does a website or an app cost?"),
    link: { label: "Send us your project", href: "/contact" },
    words: [
      "how much", "price of", "cost of", "cost*", "price*", "pricing", "quote*", "quotation", "budget", "fee", "fees", "charge", "charges",
      "rate", "rates", "expensive", "cheap", "afford*", "estimate", "kitna", "kitne", "kitnay", "kitni", "paisay", "paise",
      "qeemat", "qimat", "kharcha", "kharch", "package", "packages",
    ],
    next: ["payment", "timeline", "start"],
  },
  {
    id: "payment",
    question: "When do I pay?",
    answer:
      "Fees, milestones and any deposit are written into the agreement, so you know them before work starts. Work outside the agreed scope is quoted separately.",
    link: { label: "Terms and conditions", href: "/terms-and-conditions" },
    words: [
      "when do i pay", "how do i pay", "pay upfront", "pay up front", "payment", "payments", "deposit", "advance",
      "instalment*", "installment*", "milestone*", "invoice terms", "refund*", "upfront",
    ],
    next: ["start", "ownership", "changes"],
  },
  {
    id: "timeline",
    question: "How long does it take?",
    answer: faq("timeline"),
    words: [
      "how long", "how soon", "how quickly", "how fast", "timeline", "time frame", "timeframe", "deadline", "duration",
      "delivery time", "when will it be ready", "weeks", "months", "urgent*", "kitna time", "kitne din", "kitna waqt", "kab tak",
    ],
    next: ["process", "pricing", "start"],
  },
  {
    id: "start",
    question: "How do we start?",
    answer: placeAnswer(ukPage, "How do we start?"),
    link: { label: "Send us a message", href: "/contact" },
    words: [
      "how do we start", "how to start", "get started", "getting started", "start a project", "start my project", "begin",
      "hire", "next step", "next steps", "new project", "have a project", "have an idea", "start", "shuru",
    ],
    next: ["pricing", "process", "contact"],
  },
  {
    id: "process",
    question: "How do you work?",
    answer:
      "We talk about your goals first, then send a written plan with the price and dates. You see the screens before we build them. After that we build, test and launch, and we can support it afterwards.",
    words: [
      "how do you work", "your process", "process", "steps", "stages", "method", "methodology", "agile", "see the design",
      "see it before", "preview", "mockup*",
    ],
    next: ["timeline", "changes", "support"],
  },
  {
    id: "website",
    question: "Can you build my website?",
    answer:
      "Yes. We build business websites, online shops, booking sites and customer portals that work well on phones, tablets and computers.",
    link: { label: "Web development", href: "/services/web-development" },
    words: [
      "website*", "web site", "webpage", "web page", "landing page", "online shop", "online store", "ecommerce", "e commerce",
      "shopify", "wordpress", "web development", "redesign", "booking site", "portal", "web", "online orders",
    ],
    next: ["pricing", "timeline", "work"],
  },
  {
    id: "mobile",
    question: "Do your apps work on iPhone and Android?",
    answer: faq("web-mobile"),
    link: { label: "Mobile app development", href: "/services/mobile-app-development" },
    words: [
      "mobile app*", "phone app", "iphone", "ios", "android", "app store", "play store", "app development", "app", "apps", "flutter", "react native",
    ],
    next: ["pricing", "work", "timeline"],
  },
  {
    id: "software",
    question: "Do I need custom software?",
    answer: faq("custom-software"),
    link: { label: "Custom software", href: "/services/custom-software" },
    words: [
      "custom software", "business software", "software", "crm", "erp", "inventory", "stock", "dashboard", "spreadsheet*",
      "excel", "management system", "pos", "point of sale", "system", "database", "admin panel", "order tracking",
    ],
    next: ["integration", "pricing", "ownership"],
  },
  {
    id: "automation",
    question: "What can you automate?",
    answer: faq("agentic-ai"),
    link: { label: "Business automation", href: "/services/business-automation" },
    words: [
      "automat*", "workflow*", "repetitive", "save time", "manual work", "data entry", "follow up*", "followup*", "zapier", "agentic",
    ],
    next: ["ai", "integration", "pricing"],
  },
  {
    id: "ai",
    question: "What AI tools do you make?",
    answer:
      "Assistants that answer common customer questions, document search that shows where each answer came from, and short summaries of long emails and reports. Your team stays in control of what matters.",
    link: { label: "AI solutions", href: "/services/ai-solutions" },
    words: [
      "ai", "artificial intelligence", "chatbot*", "chatbot for", "a chatbot", "ai chat", "chat bot*", "machine learning", "assistant*", "gpt", "chatgpt", "llm",
      "document search", "ai agent*", "ai tool*", "smart tool*",
    ],
    next: ["ai-review", "automation", "pricing"],
  },
  {
    id: "ai-review",
    question: "Does a person check what the AI does?",
    answer: faq("ai-review"),
    words: ["person check", "does the ai", "what the ai does", "check the ai", "review ai", "ai mistakes", "human review", "trust ai", "ai safe", "reliable ai", "ai accurate", "ai make mistakes"],
    next: ["ai", "privacy", "start"],
  },
  {
    id: "design",
    question: "Do you do design?",
    answer:
      "Yes. We design clear screens for websites, apps and software, and you can see and test the design before we build it.",
    link: { label: "Our services", href: "/services" },
    words: ["design", "designs", "designer", "ui", "ux", "ui ux", "user interface", "prototype", "wireframe*", "figma", "branding"],
    next: ["process", "work", "pricing"],
  },
  {
    id: "integration",
    question: "Can you connect to software we already use?",
    answer: faq("ai-integration"),
    words: [
      "integrat*", "connect to", "connect with", "connect our", "existing software", "software we already use", "existing system",
      "already use", "api", "sync",
    ],
    next: ["takeover", "automation", "pricing"],
  },
  {
    id: "takeover",
    question: "Can you improve an app we already have?",
    answer: placeAnswer(ukPage, "Can you take over an app or system we already have?"),
    words: [
      "take over", "existing app", "existing website", "app we already have", "already have an app", "already have a website",
      "old website", "improve my", "improve our", "fix my", "fix our", "another developer", "previous developer", "unfinished", "update my", "upgrade",
    ],
    next: ["pricing", "support", "start"],
  },
  {
    id: "work",
    question: "Can I see your work?",
    answer:
      "Yes. We have built Recovero, an app for booking a recovery truck, an app that helps UK learners find a driving instructor, a booking app for small businesses, a website for education agents, and AI agents for phone calls and customer care. The portfolio also has concept designs, which are labelled as concepts.",
    link: { label: "See our work", href: "/portfolio" },
    words: [
      "portfolio", "your work", "previous work", "past work", "examples", "example", "case stud*", "projects you", "have you built", "have you made",
      "show me", "samples", "sample", "your clients", "references", "experience", "recovero", "driving instructor", "education agent*",
    ],
    next: ["team", "pricing", "start"],
  },
  {
    id: "team",
    question: "Who runs the company?",
    answer:
      "Dr. Nabeela Kausar is our CEO. She holds a PhD in Artificial Intelligence and sets the direction for our work in AI and software.",
    link: { label: "Leadership and vision", href: "/team" },
    words: [
      "ceo", "founder", "owner of", "who runs", "who owns", "who is behind", "your team", "leadership", "director", "nabeela", "kausar", "phd",
      "about you", "about your company", "about the company", "who are you guys",
    ],
    next: ["work", "location", "services"],
  },
  {
    id: "location",
    question: "Where are you based?",
    answer: faq("location"),
    link: { label: "About us", href: "/about" },
    words: [
      "where are you", "location", "located", "based", "office", "address", "islamabad", "manchester", "pakistan", "lahore", "karachi", "rawalpindi", "visit you",
      "which country", "kahan", "kidhar",
    ],
    next: ["uk", "contact", "services"],
  },
  {
    id: "uk",
    question: "Do you work with UK companies?",
    answer:
      "Yes. We work with clients in the UK, the USA and Europe by email, WhatsApp and phone. Mornings in the UK suit both sides, because Pakistan is a few hours ahead.",
    link: { label: "App development for the UK", href: "/app-development-uk" },
    words: [
      "uk", "in the uk", "in london", "in england", "united kingdom", "england", "london", "britain", "british", "scotland", "wales", "usa", "america", "us company", "europe", "international",
      "abroad", "overseas", "time zone", "timezone", "remote*", "dubai", "uae", "other countries", "outside pakistan",
    ],
    next: ["contact", "privacy", "start"],
  },
  {
    id: "industries",
    question: "Do you work with small businesses?",
    answer: faq("industries"),
    words: [
      "small business*", "startup*", "start up", "what types of business*", "which industries", "industry", "industries", "sector", "local shop",
      "~restaurant*", "~clinic*", "~school*", "~shop*", "~hotel*", "~salon*", "~factory", "~hospital*",
    ],
    next: ["services", "pricing", "start"],
  },
  {
    id: "ownership",
    question: "Will I own what you build?",
    answer: placeAnswer(ukPage, "Will I own the app or website?"),
    link: { label: "Terms and conditions", href: "/terms-and-conditions" },
    words: [
      "will i own", "do i own", "who will own", "who owns it", "who owns the", "ownership", "source code", "intellectual property", "copyright", "belong to me", "belongs to me", "rights to",
    ],
    next: ["support", "privacy", "start"],
  },
  {
    id: "changes",
    question: "What if I need changes later?",
    answer: faq("changes"),
    words: ["need changes", "make changes", "change my mind", "changes", "revision*", "extra feature*", "add feature*", "scope"],
    next: ["support", "process", "pricing"],
  },
  {
    id: "support",
    question: "Do you help after launch?",
    answer: faq("support"),
    words: [
      "after launch", "after the launch", "after it is finished", "after it launches", "maintenance", "maintain", "hosting", "ongoing", "updates",
      "bug*", "warranty", "support", "after delivery", "domain",
    ],
    next: ["ownership", "changes", "start"],
  },
  {
    id: "privacy",
    question: "How do you handle our data?",
    answer:
      "Your business information is kept confidential and used only for your project. If your project involves personal data, tell us at the start and we will agree in writing how it is handled.",
    link: { label: "Privacy policy", href: "/privacy-policy" },
    words: ["privacy", "gdpr", "data protection", "personal data", "our data", "my data", "confidential*", "nda", "secure", "security", "safe"],
    next: ["ownership", "uk", "start"],
  },
  {
    id: "contact",
    question: "How can I contact you?",
    answer: `Email ${email} or message us on WhatsApp at ${whatsappNumber}. You can also leave your details here. We reply within 24 hours.`,
    link: { label: "Contact page", href: "/contact" },
    words: [
      "contact", "email", "e mail", "phone number", "your number", "whatsapp", "call you", "reach you", "get in touch", "rabta", "raabta",
      "how quickly do you reply", "when will you reply", "reply time", "opening hours", "working hours",
    ],
    next: ["start", "location", "pricing"],
  },
  {
    id: "person",
    question: "Talk to the team",
    answer:
      "Of course. Leave your email or WhatsApp number and our team will reply within 24 hours.",
    words: [
      "talk to someone", "talk to a person", "talk to a human", "speak to someone", "speak to a person", "speak to", "speak with", "talk to", "real person",
      "human", "representative", "sales team", "call me", "call back", "callback", "meeting", "book a call", "schedule a call", "contact me", "message me",
      "email me", "baat karni", "baat karna",
    ],
    needsTeam: true,
  },
  {
    id: "problem",
    answer:
      "I'm sorry about that. Leave your email or WhatsApp number with a few words about what went wrong, and our team will get back to you.",
    words: [
      "complain*", "not working", "stopped working", "is broken", "doesn't work", "does not work", "unhappy", "nobody replied", "no reply", "no response", "still waiting",
      "existing client", "existing customer",
    ],
    needsTeam: true,
  },
  {
    id: "jobs",
    answer:
      "There are no jobs listed on this website. Leave your email and our team can tell you if anything is open.",
    words: [
      "job", "jobs", "career*", "vacancy", "vacancies", "internship*", "intern", "hiring", "work for you", "work with you as", "my cv", "resume", "join your team", "naukri",
    ],
    needsTeam: true,
  },
  {
    id: "about-chat",
    answer:
      "I'm an automatic assistant, so I can only answer common questions from this website. A person from our team reads the chat afterwards. Leave your email or WhatsApp number if you would like a reply.",
    words: [
      "are you a bot", "are you a robot", "are you human", "are you real", "are you ai", "are you an ai", "is this a bot", "is this ai", "am i talking to",
      "who am i talking", "who are you", "what are you", "your name",
    ],
    needsTeam: true,
  },
  {
    id: "salam",
    answer: "Wa alaikum assalam! What would you like to know?",
    words: ["salam", "salaam", "assalam*", "asalam*", "aoa"],
    next: ["services", "pricing", "timeline"],
    smallTalk: true,
  },
  {
    id: "hello",
    answer: "Hello! What would you like to know?",
    words: ["hi", "hello", "hey", "hiya", "good morning", "good afternoon", "good evening", "greetings", "helo"],
    next: ["services", "pricing", "timeline"],
    smallTalk: true,
  },
  {
    id: "thanks",
    answer: "You're welcome. Is there anything else you would like to know?",
    words: ["thank*", "thanx", "thx", "cheers", "shukria", "shukriya", "great", "perfect", "ok", "okay", "nice"],
    next: ["start", "contact"],
    smallTalk: true,
  },
  {
    id: "bye",
    answer: "Goodbye, and thank you for visiting. Our team will see this chat.",
    words: ["bye", "goodbye", "see you", "khuda hafiz", "allah hafiz"],
    smallTalk: true,
  },
];

/** The questions shown when the chat opens. */
export const openingQuestions = ["services", "pricing", "timeline", "uk", "start"];

export const chatCopy = {
  opening:
    "Hello! I'm the automatic assistant for STRATA AI Technologies. Choose a question, or type your own.",
  unknown:
    "I don't have an answer to that, but our team can help. Leave your email or WhatsApp number and they will reply within 24 hours.",
  /** For a question we can't answer from somebody who has already left their details. */
  passedOn: "Our team will answer that when they reply to you. They already have your details and this chat.",
  sent: (name: string) =>
    `Thank you${name ? `, ${name}` : ""}. Our team has your details and this chat, and will reply within 24 hours.`,
  notSent: `That didn't go through. Please message us on WhatsApp at ${whatsappNumber} or email ${email}.`,
};
