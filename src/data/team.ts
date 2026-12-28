import type { TeamMember } from "@/types";

/**
 * The people shown on the homepage and on /team.
 * To add a photo, put the file in /public/images/team and set, for example:
 * photo: { src: "/images/team/nabeela-kausar.jpg", alt: "Dr. Nabeela Kausar", width: 800, height: 1000 }
 * Until then the person's initials are shown.
 */
export const team: TeamMember[] = [
  {
    id: "nabeela-kausar",
    name: "Dr. Nabeela Kausar",
    role: "CEO at Strata AI",
    credential: "PhD in Artificial Intelligence",
    bio: "Dr. Nabeela Kausar leads Strata AI Technologies and sets the direction for its work in artificial intelligence and software. With a doctorate in the field, Dr. Kausar takes a research-led approach to practical business problems: understand the need, choose the right technology, test it carefully, and keep people in control of the decisions that matter.",
    areas: ["Company strategy", "Artificial intelligence", "Responsible use of AI"],
    initials: "NK",
    leadership: true,
    isPlaceholder: false,
  },
];
