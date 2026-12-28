import type { Faq, FaqCategory } from "@/types";

export const faqCategories: FaqCategory[] = [
  "General Company Questions",
  "Services",
  "AI & Automation",
  "Development Process",
  "Projects & Pricing",
  "Support & Maintenance",
];

export const faqs: Faq[] = [
  {
    id: "industries",
    category: "General Company Questions",
    question: "What types of businesses do you work with?",
    answer:
      "We work with businesses of all sizes — from local shops, trade companies, and professional services to growing startups. We take time to understand your daily operations and build tools that fit your specific workflow.",
  },
  {
    id: "location",
    category: "General Company Questions",
    question: "Where is STRATA AI Technologies based?",
    answer:
      "We have offices in Islamabad, Pakistan, and Manchester, United Kingdom. We work with local businesses in both countries, and with clients in the USA, Europe, and other markets.",
  },
  {
    id: "services",
    category: "Services",
    question: "What can STRATA AI Technologies build for my business?",
    answer:
      "We create professional websites, mobile apps, custom business software, and automated tools that handle routine daily tasks. You can hire us for a single project (like a new website or mobile app) or to design and build a complete system from scratch.",
  },
  {
    id: "custom-software",
    category: "Services",
    question: "What is custom business software, and why do I need it?",
    answer:
      "Custom software is built specifically for how your business works, rather than forcing you to adapt to a generic monthly subscription. It replaces disorganized spreadsheets with one simple dashboard where your orders, customer details, and inventory are kept in one safe place.",
  },
  {
    id: "web-mobile",
    category: "Services",
    question: "Do your mobile apps work on both iPhone and Android?",
    answer:
      "Yes. We create mobile applications that run smoothly on both Apple iPhones and Android phones, so all your customers can easily access your services without having to build two separate apps.",
  },
  {
    id: "agentic-ai",
    category: "AI & Automation",
    question: "What is business automation, and how does it save me time?",
    answer:
      "Business automation connects your daily tools (like email, spreadsheets, and messaging) so routine work happens automatically. For example, when a new customer inquiry or order arrives, the system can automatically log it, update your records, and send a confirmation — saving your staff hours of manual typing every week.",
  },
  {
    id: "ai-integration",
    category: "AI & Automation",
    question: "Can you connect new tools to the software we already use?",
    answer:
      "Yes, in most cases we can connect new features, forms, or automation to the software you already use every day. We review your current setup first and recommend the simplest, most practical solution.",
  },
  {
    id: "ai-review",
    category: "AI & Automation",
    question: "Do people still review AI-generated work?",
    answer:
      "Yes. We design AI tools so your team can review and approve important actions. Assistants and automations are meant to reduce repetitive work, not to send unchecked messages or make high-risk decisions on their own.",
  },
  {
    id: "start",
    category: "Development Process",
    question: "How do we get started on a project?",
    answer:
      "Simply send us a message through our contact form. Tell us a little about your business and what you want to achieve. We will reply within 24 hours to discuss your goals and answer any questions.",
  },
  {
    id: "timeline",
    category: "Development Process",
    question: "How long does it take to complete a project?",
    answer:
      "It depends on the size of the project. A straightforward website or workflow automation can take just a few weeks, while a larger custom software system takes longer. Before we begin, we provide a clear project schedule with agreed milestones so you always know what to expect.",
  },
  {
    id: "pricing",
    category: "Projects & Pricing",
    question: "How is project pricing decided?",
    answer:
      "Pricing depends on the scope of work, the features you need, and the timeline. After we understand your goals, we share a written outline of the work and fees before building starts.",
  },
  {
    id: "changes",
    category: "Projects & Pricing",
    question: "What if we need changes after work has started?",
    answer:
      "We plan the first version around the features that matter most. Additional work outside that agreed scope is discussed and quoted separately so the original timeline stays clear.",
  },
  {
    id: "support",
    category: "Support & Maintenance",
    question: "Do you help after the project launches?",
    answer:
      "Yes. After launch we can help with hosting, fixes, and ongoing updates so the site or system stays usable. Support after the initial project is agreed as part of the engagement or as a follow-on arrangement.",
  },
];

export function faqsByCategory(category: FaqCategory): Faq[] {
  return faqs.filter((faq) => faq.category === category);
}
