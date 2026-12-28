import Image from "next/image";
import { about } from "@/data/about";
import { team } from "@/data/team";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/types";

export const teamMembers = team.filter((member) => !member.isPlaceholder && member.name);

/** A photo when there is one, otherwise the person's initials on the same coloured wall as the homepage. */
function Portrait({ member }: { member: TeamMember }) {
  const frame = "relative aspect-[4/5] w-28 shrink-0 self-start overflow-hidden rounded-lg bg-surface-strong sm:w-40";

  if (member.photo) {
    return (
      <div className={frame}>
        <Image src={member.photo.src} alt={member.photo.alt} fill sizes="10rem" className="object-cover" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        frame,
        "@container flex items-center justify-center bg-[url(/images/art/daylight-lilac.webp)] bg-cover bg-[position:30%_20%]",
      )}
    >
      <span className="text-[34cqw] font-semibold leading-none tracking-[-0.04em] text-[#14171c]">
        {member.initials}
      </span>
    </div>
  );
}

export function Profiles() {
  return (
    <ul className="space-y-10">
      {teamMembers.map((member) => (
        <li key={member.id} className="grid gap-5 sm:grid-cols-[10rem_1fr] sm:gap-7 lg:grid-cols-[10rem_1fr_15rem] lg:gap-10">
          <Portrait member={member} />
          <div>
            <h3 className="type-sub">{member.name}</h3>
            <p className="mt-0.5 font-medium text-accent-text">{member.role}</p>
            {member.credential ? <p className="type-body font-medium">{member.credential}</p> : null}
            <p className="mt-3 max-w-2xl type-body text-muted">{member.bio}</p>
          </div>
          {member.areas?.length ? (
            <div className="sm:col-start-2 lg:col-start-3">
              <p className="type-body font-semibold">Responsible for</p>
              <ul className="mt-2 text-sm">
                {member.areas.map((area) => (
                  <li key={area} className="border-t border-border-strong py-2 last:border-b">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function VisionAndAim() {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {[about.vision, about.mission].map(({ title, text }) => (
        <div key={title} className="border-t-2 border-accent pt-4">
          <dt className="type-sub">{title}</dt>
          <dd className="mt-1.5 max-w-xl type-body text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
