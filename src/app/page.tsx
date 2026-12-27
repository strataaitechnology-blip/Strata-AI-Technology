import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { Hero } from "@/components/sections/hero";
import { Clients } from "@/components/sections/home/clients";
import { Closing } from "@/components/sections/home/closing";
import { HomeAbout } from "@/components/sections/home/about";
import { LatestPosts } from "@/components/sections/home/latest-posts";
import { Questions } from "@/components/sections/home/questions";
import { ServicesRow } from "@/components/sections/home/services-row";
import { Steps } from "@/components/sections/home/steps";
import { Work } from "@/components/sections/home/work";
import { TeamSection } from "@/components/sections/team-section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ path: "/" });

export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestPosts />
      <HomeAbout />
      <ServicesRow />
      <Clients />
      <Work />
      <Steps />
      <TeamSection />
      <Questions />
      <Closing />
      <ContactSection />
    </>
  );
}
