import type { LucideIcon } from "lucide-react";

/* ── Navigation ─────────────────────────────────────────── */
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

/* ── Services ───────────────────────────────────────────── */
export type ServiceVisualId =
  | "software"
  | "web"
  | "mobile"
  | "design"
  | "agentic"
  | "ai-systems";

export interface Service {
  /** URL-safe id, also used as the homepage services anchor (e.g. #agentic-ai). */
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  visual: ServiceVisualId;
  capabilities: string[];
  /** Optional named tools or sub-services with a short description. */
  tools?: { name: string; description: string }[];
  featured?: boolean;
  /** Dedicated landing page, when one exists. */
  pageHref?: string;
}

export interface ServicePage {
  slug: string;
  title: string;
  /** Title shown in search results, when it should say more than the page heading. */
  metaTitle?: string;
  metaDescription: string;
  heroDescription: string;
  intro: string[];
  benefitsHeading: string;
  benefits: { title: string; description: string }[];
  useCasesHeading: string;
  useCases: { title: string; description: string }[];
  deliverablesHeading: string;
  deliverables: { name: string; description: string }[];
  relatedSlugs: string[];
}

export interface FlowStep {
  label: string;
  description: string;
  icon: LucideIcon;
}

/* ── Solutions ──────────────────────────────────────────── */
export type SolutionStageId =
  | "challenge"
  | "strategy"
  | "technology"
  | "intelligence"
  | "impact";

export interface SolutionStage {
  id: SolutionStageId;
  label: string;
}

export interface Solution {
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  stages: Record<SolutionStageId, string>;
}

/* ── Technology ─────────────────────────────────────────── */
export interface TechnologyGroup {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
}

/* ── Projects ───────────────────────────────────────────── */
export type ProjectCategory = "Web" | "Mobile" | "AI" | "Automation" | "Software";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  industry: string;
  description: string;
  /** Title of the STRATA service this project relates to. */
  service: string;
  serviceId: string;
  /** One line that says what the project does. */
  headline: string;
  points: Array<{ who: string; text: string }>;
  image: ImageAsset;
  /** True while the picture is a drawing rather than a real screenshot. */
  imageIsIllustration?: boolean;
  /** The picture still reads well cropped to a square, used in the moving row. */
  squareImage?: boolean;
  /** True for a design made to show what we can build. Always labelled as such, never as client work. */
  isConcept?: boolean;
  featured?: boolean;
  /** Set to false once this entry describes a real, approved project. */
  isPlaceholder: boolean;
  /** Optional link to live project, demo, or case study (can be added later). */
  projectUrl?: string;
}

/* ── Team / testimonials / FAQ ──────────────────────────── */
export interface TeamMember {
  id: string;
  role: string;
  name?: string;
  bio?: string;
  photo?: ImageAsset;
  /** A qualification, shown under the role. */
  credential?: string;
  /** Two or three things this person is responsible for. */
  areas?: string[];
  /** Shown in place of a photo until there is one. */
  initials?: string;
  /** Leaders are shown first, on their own row. */
  leadership?: boolean;
  linkedin?: string;
  /** Set to false once this entry describes a real team member. */
  isPlaceholder: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  /** Set to false once this entry is a genuine, approved testimonial. */
  isPlaceholder: boolean;
}

export type FaqCategory =
  | "General Company Questions"
  | "Services"
  | "AI & Automation"
  | "Development Process"
  | "Projects & Pricing"
  | "Support & Maintenance";

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
}

/* ── Process / principles ───────────────────────────────── */
export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Principle {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  highlights?: string[];
  href?: string;
}

/* ── Contact ────────────────────────────────────────────── */
export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface ContactApiResponse {
  ok: boolean;
  /** true only when an email provider actually accepted the message. */
  delivered?: boolean;
  message: string;
  errors?: ContactFieldErrors;
}

export interface SocialLink {
  id: "linkedin" | "facebook" | "instagram" | "x";
  label: string;
  /** null = placeholder (no real profile yet). */
  href: string | null;
}

/* ── Blogs ──────────────────────────────────────────────── */
export const BLOG_CATEGORIES = [
  "AI",
  "Machine Learning",
  "Technology",
  "Research",
  "Software",
  "Business",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory | string;
  publishedAt: string;
  coverUrl: string;
  /** The cover still reads well cropped to a square, used in the moving row. */
  squareCover?: boolean;
  /** Set for posts published as a PDF from /admin/blogs. */
  pdfUrl?: string;
  /** Set for articles written directly in src/data/articles.ts. */
  body?: ArticleBlock[];
}

export type ArticleBlock =
  | { heading: string }
  | { text: string }
  | { list: string[] }
  | { sources: Array<{ label: string; href: string }> };

/* ── Legal ──────────────────────────────────────────────── */
export interface LegalTable {
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  table?: LegalTable;
  subsections?: Array<{
    id: string;
    title: string;
    paragraphs?: string[];
    list?: string[];
    table?: LegalTable;
  }>;
}
