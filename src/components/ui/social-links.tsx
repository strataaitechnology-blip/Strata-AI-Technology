import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/ui/social-icons";
import { socialLinks } from "@/config/social";
import { cn } from "@/lib/utils";

const icons = {
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  x: XIcon,
} as const;

/** Links to every profile that has a URL in src/config/social.ts. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)} aria-label="Social media">
      {socialLinks.map((link) => {
        if (!link.href) return null;
        const Icon = icons[link.id];
        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              title={link.label}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-strong text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-white"
              suppressHydrationWarning
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
