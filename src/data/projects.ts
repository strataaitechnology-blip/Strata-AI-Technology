import type { Project, ProjectCategory } from "@/types";

export const projectCategories: Array<"All" | ProjectCategory> = ["All", "Mobile", "Web", "Software", "Automation", "AI"];

/**
 * The pictures are drawings of how each app works, not screenshots. To use real
 * screenshots, put them in /public/images/projects, point `image` at them and
 * set `imageIsIllustration` to false.
 */
export const projects: Project[] = [
  {
    slug: "recovero",
    squareImage: true,
    name: "Recovero",
    category: "Mobile",
    industry: "Vehicle recovery",
    headline: "Recovery trucks bid for the job",
    description:
      "An app for booking a recovery truck. When a vehicle needs recovering, the job is broadcast to recovery truck operators, and they bid for it online.",
    points: [
      { who: "For the driver", text: "Ask once, and the job goes out to recovery truck operators." },
      { who: "For the truck operator", text: "See jobs as they are broadcast, and bid for them online." },
    ],
    service: "Mobile App Development",
    serviceId: "web-app-development",
    image: {
      src: "/images/projects/recovero-screens.jpg",
      alt: "Illustration of two phones: a driver receiving bids from recovery trucks, and a truck operator sending a bid",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    featured: true,
    isPlaceholder: false,
  },
  {
    slug: "driving-instructor-app",
    squareImage: true,
    name: "Driving instructor app",
    category: "Mobile",
    industry: "Driving lessons, United Kingdom",
    headline: "Learners find an instructor who is free",
    description:
      "An app for the United Kingdom that brings learner drivers and driving instructors together. Learners look for an instructor, and instructors broadcast when they are available to every learner.",
    points: [
      { who: "For the learner", text: "Find a driving instructor in the app." },
      { who: "For the instructor", text: "Broadcast your free times to all learners at once." },
    ],
    service: "Mobile App Development",
    serviceId: "web-app-development",
    image: {
      src: "/images/projects/driving-instructor-screens.jpg",
      alt: "Illustration of two phones: a learner choosing an instructor, and an instructor broadcasting free times",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    featured: true,
    isPlaceholder: false,
  },
  {
    slug: "education-agents-website",
    name: "Education agents website",
    category: "Web",
    industry: "Education agents",
    headline: "Find a course, then ask an agent",
    description:
      "Website development for education agents who help students study abroad. Students look through countries and courses, then send their questions to the agent.",
    points: [
      { who: "For students", text: "Look through countries and courses on a phone or a computer, and ask for help." },
      { who: "For the agent", text: "Show what you offer in one place, and get enquiries from students through the website." },
    ],
    service: "Web Development",
    serviceId: "web-development",
    image: {
      src: "/images/projects/education-agents-screens.jpg",
      alt: "Illustration of an education agent's website on a tablet, and its list of courses on a phone",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    featured: true,
    isPlaceholder: false,
  },
  {
    slug: "ecommerce-customer-care-agent",
    name: "E-commerce customer care agent",
    category: "AI",
    industry: "Online shops",
    headline: "Shoppers get an answer straight away",
    description:
      "An AI agent that manages customer care for an online shop. It answers everyday questions about orders, delivery and returns, and passes anything difficult to the shop's team.",
    points: [
      { who: "For the shopper", text: "Ask about an order in your own words, and get an answer without waiting in a queue." },
      { who: "For the shop", text: "Spend less time on repeated questions, and step in when a customer needs a person." },
    ],
    service: "AI Solutions & Smart Tools",
    serviceId: "ai-based-systems",
    image: {
      src: "/images/projects/shop-care-agent-screens.jpg",
      alt: "Illustration of a shopper asking about an order on a phone, and the shop's customer care list on a tablet",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    featured: true,
    isPlaceholder: false,
  },
  {
    slug: "restaurant-ordering-website",
    name: "Restaurant ordering website",
    category: "Web",
    industry: "Restaurants and takeaways",
    headline: "Order at home, collect it hot",
    description:
      "A website where a restaurant takes its own orders. Customers pick their dishes, choose a collection time and pay, and the kitchen sees the order straight away.",
    points: [
      { who: "For the customer", text: "Choose dishes and a collection time on a phone. There's no app to download and nobody to ring." },
      { who: "For the restaurant", text: "Orders arrive on one screen, and a dish that has run out can be switched off in seconds." },
    ],
    service: "Web Development",
    serviceId: "web-development",
    image: {
      src: "/images/projects/concept-restaurant.jpg",
      alt: "Illustration of a restaurant website on a tablet, and an order with a collection time on a phone",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    isConcept: true,
    isPlaceholder: false,
  },
  {
    slug: "wholesale-stock-system",
    name: "Wholesale stock system",
    category: "Software",
    industry: "Wholesalers and shops",
    headline: "Know what is on the shelf",
    description:
      "A stock system for a small warehouse. Staff scan items with a phone, the numbers update for everyone, and anything running low is marked before it runs out.",
    points: [
      { who: "For warehouse staff", text: "Scan a barcode, type the count and move on to the next shelf." },
      { who: "For the manager", text: "See what is low, where it is kept and which deliveries are due today." },
    ],
    service: "Custom Business Software",
    serviceId: "software-development",
    image: {
      src: "/images/projects/concept-stock.jpg",
      alt: "Illustration of a stock list on a tablet, and a phone scanning a barcode",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    isConcept: true,
    isPlaceholder: false,
  },
  {
    slug: "enquiry-follow-up",
    name: "Enquiry follow-up",
    category: "Automation",
    industry: "Heating, plumbing and repair companies",
    headline: "Every enquiry gets an answer",
    description:
      "An automation for companies that quote for jobs. It replies to new enquiries, offers visit times and reminds customers about quotes they haven't answered.",
    points: [
      { who: "For the customer", text: "Get a reply straight away and pick a visit time in the same conversation." },
      { who: "For the owner", text: "See every job on one board, and approve the important messages before they go out." },
    ],
    service: "Business Automation",
    serviceId: "agentic-ai",
    image: {
      src: "/images/projects/concept-enquiries.jpg",
      alt: "Illustration of an enquiries board on a tablet, and a customer choosing a visit time on a phone",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    isConcept: true,
    isPlaceholder: false,
  },
  {
    slug: "document-assistant",
    name: "Document assistant",
    category: "AI",
    industry: "Offices with a lot of paperwork",
    headline: "Ask a question, get the page",
    description:
      "An AI assistant that searches a company's own contracts, policies and manuals. It answers in a sentence or two and shows the page the answer came from.",
    points: [
      { who: "For staff", text: "Ask in your own words instead of opening file after file." },
      { who: "For the company", text: "Every answer links to its source, so anyone can check it before relying on it." },
    ],
    service: "AI Solutions & Smart Tools",
    serviceId: "ai-based-systems",
    image: {
      src: "/images/projects/concept-documents.jpg",
      alt: "Illustration of an assistant answering a question about a lease, beside the page the answer came from",
      width: 1400,
      height: 1000,
    },
    imageIsIllustration: true,
    isConcept: true,
    isPlaceholder: false,
  },
];

/** Work we have built. */
export const builtProjects = projects.filter((project) => !project.isPlaceholder && !project.isConcept);

/** Designs made to show what we can build. Never mix these with built work. */
export const conceptProjects = projects.filter((project) => !project.isPlaceholder && project.isConcept);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
