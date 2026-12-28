import type { TeamMember } from "@/types";

/**
 * The STRATA team, shown on the homepage and on /team.
 * To add a photo, put the file in /public/images/team and set, for example:
 * photo: { src: "/images/team/fazal.jpg", alt: "Fazal", width: 600, height: 600 }
 * Until then the person's initials are shown.
 */
export const team: TeamMember[] = [
  {
    id: "fazal",
    name: "Fazal",
    role: "Director",
    bio: "Fazal oversees our work with clients, from the first conversation to the day a project goes live. The work, the price and the dates are agreed in writing before we start, and Fazal is accountable for keeping to them.",
    areas: ["Client relationships", "Project planning", "Delivery"],
    initials: "F",
    leadership: true,
    isPlaceholder: false,
  },
  {
    id: "nabeela-kausar",
    name: "Dr Nabeela Kausar",
    role: "CEO",
    credential: "PhD in Artificial Intelligence",
    bio: "Dr Nabeela Kausar sets the direction of the company and leads its work in artificial intelligence. A PhD in the field shapes how we use it: to solve a real problem, tested before it reaches your customers, with people approving the decisions that matter.",
    areas: ["Company direction", "Artificial intelligence", "Responsible use of AI"],
    initials: "NK",
    leadership: true,
    isPlaceholder: false,
  },
  {
    id: "adnan",
    name: "Adnan",
    role: "Front End Developer",
    bio: "Adnan builds the part of a website or app that your customers see and use. The goal is a screen that makes sense at first glance and works as well on a phone as it does on a computer.",
    areas: ["Website and app screens", "Layouts for every screen size", "Loading speed"],
    initials: "A",
    isPlaceholder: false,
  },
  {
    id: "munib",
    name: "Munib",
    role: "Back End Developer",
    bio: "Munib builds the part your customers never see: the databases, logins and connections that keep information in the right place and your systems in step with each other.",
    areas: ["Databases", "Logins and access", "Links between systems"],
    initials: "M",
    isPlaceholder: false,
  },
  {
    id: "azher",
    name: "Azher",
    role: "Website Developer (Trainee)",
    bio: "Azher is training with our development team, building and updating web pages and checking them on different phones and browsers.",
    areas: ["Web pages", "Content updates", "Testing on devices"],
    initials: "A",
    isPlaceholder: false,
  },
];
