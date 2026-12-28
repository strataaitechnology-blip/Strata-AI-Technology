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
    slug: "small-business-booking-app",
    name: "Booking app for small businesses",
    category: "Mobile",
    industry: "Salons, clinics and local services",
    headline: "Customers book, the diary fills itself in",
    description:
      "A booking app for small businesses. Customers choose a service and a free time on their phone, and the booking goes straight into the business's diary.",
    points: [
      { who: "For the customer", text: "See which times are free and book one, without having to ring." },
      { who: "For the business", text: "See the week's bookings in one diary, and add one yourself when somebody calls." },
    ],
    service: "Mobile App Development",
    serviceId: "web-app-development",
    image: {
      src: "/images/projects/booking-app-screens.jpg",
      alt: "Illustration of a customer booking a haircut on a phone, and the salon's weekly diary on a tablet",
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
    slug: "ai-call-agent",
    name: "AI call agent",
    category: "AI",
    industry: "Businesses that take calls",
    headline: "The phone gets answered",
    description:
      "An automated agent that handles phone calls for a business. It answers common questions, notes what the caller needs, and passes the call to a person when it should.",
    points: [
      { who: "For the caller", text: "Speak normally and get an answer, instead of waiting or leaving a voicemail." },
      { who: "For the business", text: "Read what each caller wanted, and follow up on the calls that need you." },
    ],
    service: "AI Solutions & Smart Tools",
    serviceId: "ai-based-systems",
    image: {
      src: "/images/projects/call-agent-screens.jpg",
      alt: "Illustration of a call being handled on a phone, and the agent's notes from the day's calls on a tablet",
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
      src: "/images/projects/concept-restaurant-site.jpg",
      alt: "A restaurant website with photographs of its burgers on a tablet, and a basket with a collection time on a phone",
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
