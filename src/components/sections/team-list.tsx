import Image from "next/image";
import { team } from "@/data/team";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/types";

export const teamMembers = team.filter((member) => !member.isPlaceholder && member.name);
export const leaders = teamMembers.filter((member) => member.leadership);
export const developers = teamMembers.filter((member) => !member.leadership);

const walls = [
  "bg-[url(/images/art/daylight-lilac.webp)] bg-[position:30%_20%]",
  "bg-[url(/images/art/daylight-apricot.webp)] bg-[position:60%_30%]",
  "bg-[url(/images/art/daylight-mint.webp)] bg-[position:40%_30%]",
  "bg-[url(/images/art/daylight-lilac.webp)] bg-[position:75%_60%]",
  "bg-[url(/images/art/daylight-apricot.webp)] bg-[position:15%_70%]",
];

/** A photo when there is one, otherwise the person's initials on the same coloured walls as the homepage. */
export function Portrait({ member, className, sizes }: { member: TeamMember; className?: string; sizes: string }) {
  const frame = cn("relative aspect-[4/5] shrink-0 overflow-hidden rounded-xl bg-surface-strong", className);

  if (member.photo) {
    return (
      <div className={frame}>
        <Image src={member.photo.src} alt={member.photo.alt} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        frame,
        walls[teamMembers.indexOf(member) % walls.length],
        "@container flex items-center justify-center bg-cover",
      )}
    >
      <span className="text-[34cqw] font-semibold leading-none tracking-[-0.04em] text-[#14171c]">
        {member.initials}
      </span>
    </div>
  );
}

export function Areas({ member, className }: { member: TeamMember; className?: string }) {
  if (!member.areas?.length) return null;

  return (
    <ul className={cn("text-foreground", className)}>
      {member.areas.map((area) => (
        <li key={area} className="border-t border-border-strong py-2.5 text-[0.95rem] last:border-b">
          {area}
        </li>
      ))}
    </ul>
  );
}
