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
    initials: "F",
    leadership: true,
    isPlaceholder: false,
  },
  {
    id: "nabeela-kausar",
    name: "Dr Nabeela Kausar",
    role: "CEO",
    bio: "PhD in Artificial Intelligence",
    initials: "NK",
    leadership: true,
    isPlaceholder: false,
  },
  {
    id: "adnan",
    name: "Adnan",
    role: "Front End Developer",
    initials: "A",
    isPlaceholder: false,
  },
  {
    id: "munib",
    name: "Munib",
    role: "Back End Developer",
    initials: "M",
    isPlaceholder: false,
  },
  {
    id: "azher",
    name: "Azher",
    role: "Website Developer (Trainee)",
    initials: "A",
    isPlaceholder: false,
  },
];
