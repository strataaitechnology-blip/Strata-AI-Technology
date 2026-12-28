export interface PlacePage {
  path: string;
  /** Short label for links in the footer and on other pages. */
  linkLabel: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  description: string;
  country: string;
  image: { src: string; alt: string };
  introHeading: string;
  intro: string[];
  introLink?: { label: string; href: string };
  buildHeading: string;
  build: Array<{ title: string; text: string; href: string }>;
  workHeading: string;
  work: Array<{ title: string; text: string }>;
  questions: Array<{ question: string; answer: string }>;
}

export const islamabadPage: PlacePage = {
  path: "/software-house-islamabad",
  linkLabel: "Software house in Islamabad",
  metaTitle: "Software House in Islamabad",
  metaDescription:
    "Software house in Islamabad building websites, mobile apps, business software and AI tools for companies across Pakistan. Led by a PhD in AI. We reply within 24 hours.",
  title: "Software house in Islamabad",
  description:
    "We design and build websites, mobile apps, business software and AI tools for companies in Islamabad and across Pakistan.",
  country: "Pakistan",
  image: { src: "/images/projects/recovero-screens.jpg", alt: "" },
  introHeading: "Who we are",
  intro: [
    "STRATA AI Technologies is based in Islamabad. Our CEO, Dr. Nabeela Kausar, holds a PhD in Artificial Intelligence.",
    "We work with shops, trade companies, professional firms and startups. Some need their first website. Others have outgrown a spreadsheet and want their orders, stock and customers in one place.",
  ],
  introLink: { label: "About the company", href: "/about" },
  buildHeading: "What we build for businesses in Pakistan",
  build: [
    {
      title: "Websites",
      text: "Easy to read on a phone and simple to order from. We can include cash on delivery or bank transfer, if that is how your customers pay.",
      href: "/services/web-development",
    },
    {
      title: "Mobile apps",
      text: "iPhone and Android apps for orders, bookings and staff who work away from the office.",
      href: "/services/mobile-app-development",
    },
    {
      title: "Business software",
      text: "One system for orders, stock, customers and staff, in place of notebooks and scattered spreadsheets.",
      href: "/services/custom-software",
    },
    {
      title: "Automation",
      text: "New enquiries recorded, answered and followed up, while your team approves the important steps.",
      href: "/services/business-automation",
    },
    {
      title: "AI tools",
      text: "Assistants that answer common questions, or find the right page in your documents and show you where the answer came from.",
      href: "/services/ai-solutions",
    },
  ],
  workHeading: "How we work with you",
  work: [
    { title: "A written plan first", text: "You get the work, the price and the dates in writing before anything starts." },
    { title: "You see it early", text: "We show you the screens before we build them, so changes are still easy." },
    { title: "It belongs to you", text: "Once it is paid for, what we build specially for you is yours." },
  ],
  questions: [
    {
      question: "How much does a website or an app cost?",
      answer:
        "It depends on what it has to do. Tell us what you need, and we will send you a written outline of the work, the price and the dates before anything starts.",
    },
    {
      question: "Do you work with companies outside Islamabad?",
      answer:
        "Yes. We work with businesses across Pakistan, and with clients in the UK, the USA and Europe. Most of the work can be done by email, WhatsApp and phone.",
    },
    {
      question: "Can you improve software we already use?",
      answer:
        "In most cases, yes. We look at your current setup first, then recommend the simplest way to add what is missing or connect it to your other tools.",
    },
    {
      question: "Who looks after it once it is finished?",
      answer:
        "We can look after hosting, fixes and updates. This is agreed as part of the project, or separately afterwards.",
    },
  ],
};

export const ukPage: PlacePage = {
  path: "/app-development-uk",
  linkLabel: "App development for the UK",
  metaTitle: "App and Software Development for UK Businesses",
  metaDescription:
    "Mobile apps, websites, business software and AI tools for UK businesses, from a software house led by a PhD in AI. Price and dates agreed in writing before we start.",
  title: "App and software development for UK businesses",
  description:
    "We build mobile apps, websites, business software and AI tools for companies in the United Kingdom, from our offices in Manchester and Islamabad.",
  country: "United Kingdom",
  image: { src: "/images/projects/driving-instructor-screens.jpg", alt: "" },
  introHeading: "Work we have done for the UK",
  intro: [
    "We built an app for the United Kingdom that brings learner drivers and driving instructors together. Learners look for an instructor, and instructors broadcast when they are available.",
    "If your business runs on bookings, jobs or appointments, many of the same ideas will apply to you.",
  ],
  introLink: { label: "See the driving instructor app", href: "/portfolio/driving-instructor-app" },
  buildHeading: "What we can build for you",
  build: [
    {
      title: "Mobile apps",
      text: "iPhone and Android apps for bookings, deliveries, customer accounts and teams on the road.",
      href: "/services/mobile-app-development",
    },
    {
      title: "Websites",
      text: "Sites for local firms, online shops and booking businesses, with prices in pounds and wording your customers would use.",
      href: "/services/web-development",
    },
    {
      title: "Business software",
      text: "Jobs, quotes, stock and invoices in one system, so the office and the people on site see the same thing.",
      href: "/services/custom-software",
    },
    {
      title: "Automation",
      text: "Enquiries answered straight away, visit times offered and quotes followed up, without extra typing.",
      href: "/services/business-automation",
    },
    {
      title: "AI tools",
      text: "Assistants that answer customers from your own documents and pass anything difficult to a person.",
      href: "/services/ai-solutions",
    },
  ],
  workHeading: "Working with us from the UK",
  work: [
    {
      title: "Calls in your morning",
      text: "Pakistan is five hours ahead of the UK in winter and four in summer, so mornings suit both sides.",
    },
    {
      title: "Price and dates in writing",
      text: "You know what you will get, what it costs and when it is due before anything starts.",
    },
    {
      title: "Care with personal data",
      text: "UK rules cover personal data sent to another country. Tell us at the start if your project involves any, and we will agree in writing how it is handled.",
    },
  ],
  questions: [
    {
      question: "Where is your team based?",
      answer:
        "We have offices in Manchester and in Islamabad, Pakistan. We work with UK clients by email, WhatsApp and phone, and reply within 24 hours.",
    },
    {
      question: "Will I own the app or website?",
      answer:
        "Yes. Once it is paid for, what we build specially for you belongs to you. This is set out in our terms and conditions.",
    },
    {
      question: "Can you take over an app or system we already have?",
      answer:
        "In most cases, yes. We review it first and tell you plainly whether it is better to improve it or replace it.",
    },
    {
      question: "How do we start?",
      answer:
        "Send us a few lines about what you need. We will ask any questions we have, then send a written outline of the work, the price and the dates.",
    },
  ],
};

export const placePages = [islamabadPage, ukPage];
