import { LegalDocument } from "@/components/sections/legal-document";
import { PageHero } from "@/components/sections/page-hero";
import type { LegalSection } from "@/types";

interface PolicyPageProps {
  title: string;
  description: string;
  sections: LegalSection[];
}

export function PolicyPage({ title, description, sections }: PolicyPageProps) {
  return (
    <>
      <PageHero
        title={title}
        description={description}
        breadcrumbs={[{ label: title }]}
      />
      <LegalDocument sections={sections} />
    </>
  );
}
