import Image from "next/image";
import { team } from "@/data/team";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/types";

const tints = [
  "from-[#c3bdf6] to-[#f9c7b8]",
  "from-[#ffc5a1] to-[#f6b7c6]",
  "from-[#a5d8f3] to-[#c5b8f5]",
  "from-[#a6e0d8] to-[#b9d8f5]",
  "from-[#f8d679] to-[#f7b9a4]",
];

export const teamMembers = team.filter((member) => !member.isPlaceholder && member.name);

function Person({ member, large = false }: { member: TeamMember; large?: boolean }) {
  const tint = tints[teamMembers.indexOf(member) % tints.length];
  const size = large ? "h-28 w-28 sm:h-36 sm:w-36" : "h-20 w-20 sm:h-24 sm:w-24";

  return (
    <li className={cn("flex items-center", large ? "gap-6 sm:gap-8" : "gap-5")}>
      {member.photo ? (
        <Image
          src={member.photo.src}
          alt={member.photo.alt}
          width={288}
          height={288}
          className={cn(size, "shrink-0 rounded-xl object-cover")}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            size,
            tint,
            "flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br font-semibold text-[#14171c]",
            large ? "text-4xl sm:text-5xl" : "text-3xl",
          )}
        >
          {member.initials}
        </span>
      )}
      <div className="min-w-0">
        <h3 className={cn("font-semibold leading-tight", large ? "text-2xl sm:text-3xl" : "text-xl")}>
          {member.name}
        </h3>
        <p className={cn("mt-1.5 text-accent-text", large ? "text-lg font-medium" : "font-medium")}>{member.role}</p>
        {member.bio ? <p className="mt-1 text-muted">{member.bio}</p> : null}
      </div>
    </li>
  );
}

export function TeamList() {
  const leaders = teamMembers.filter((member) => member.leadership);
  const others = teamMembers.filter((member) => !member.leadership);

  return (
    <div className="space-y-12 sm:space-y-14">
      {leaders.length > 0 ? (
        <ul className="grid gap-x-8 gap-y-8 md:grid-cols-2">
          {leaders.map((member) => (
            <Person key={member.id} member={member} large />
          ))}
        </ul>
      ) : null}
      {others.length > 0 ? (
        <ul className="grid gap-x-8 gap-y-8 border-t border-border-strong pt-12 sm:pt-14 md:grid-cols-2 lg:grid-cols-3">
          {others.map((member) => (
            <Person key={member.id} member={member} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}
