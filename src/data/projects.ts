import type { Project, ProjectCategory } from "@/types";

export const projectCategories: Array<"All" | ProjectCategory> = ["All", "Mobile"];

/**
 * The pictures are drawings of how each app works, not screenshots. To use real
 * screenshots, put them in /public/images/projects, point `image` at them and
 * set `imageIsIllustration` to false.
 */
export const projects: Project[] = [
  {
    slug: "recovero",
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
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
