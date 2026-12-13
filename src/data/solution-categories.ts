import { Building2, ChartColumn, Layers, Sparkles, Workflow, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SolutionCategory {
  id: string;
  title: string;
  summary: string;
  problem: string;
  outcome: string;
  icon: LucideIcon;
  relatedHref: string;
  relatedLabel: string;
}

export const solutionCategories: SolutionCategory[] = [
  {
    id: "ai-powered",
    title: "AI-powered solutions",
    summary: "Practical AI for customer questions, document search, and decision support — with people still in control.",
    problem: "Teams spend hours on repetitive questions, long documents, and manual summaries.",
    outcome: "Staff get faster answers from your own information, while important actions stay under human review.",
    icon: Sparkles,
    relatedHref: "/services/ai-solutions",
    relatedLabel: "AI Solutions",
  },
  {
    id: "intelligent-automation",
    title: "Intelligent automation",
    summary: "Connect email, spreadsheets, and CRMs so routine follow-ups and data entry happen with fewer copy-paste steps.",
    problem: "The same details are typed into multiple tools, and follow-ups are easy to miss.",
    outcome: "Daily hand-offs move on their own, with approval gates where something important is sent.",
    icon: Workflow,
    relatedHref: "/services/business-automation",
    relatedLabel: "Business Automation",
  },
  {
    id: "custom-business-systems",
    title: "Custom business systems",
    summary: "Software shaped around how your company actually works, instead of forcing a generic product onto your process.",
    problem: "Off-the-shelf tools do not match staff roles, inventory, or how orders really move.",
    outcome: "One system your team owns, with the screens and reports they need.",
    icon: Building2,
    relatedHref: "/services/custom-software",
    relatedLabel: "Custom Software",
  },
  {
    id: "workflow-optimization",
    title: "Workflow optimization",
    summary: "Map the slowest daily tasks and replace them with clearer steps, fewer tools, and less re-entry.",
    problem: "Work stalls between inboxes, sheets, and apps that do not talk to each other.",
    outcome: "A simpler path from request to done, using the tools you already rely on where they still help.",
    icon: Zap,
    relatedHref: "/services/business-automation",
    relatedLabel: "Business Automation",
  },
  {
    id: "data-driven",
    title: "Data-driven applications",
    summary: "Bring sales, stock, and activity into one view so decisions are based on current numbers, not guesswork.",
    problem: "Important figures live in notebooks, files, and separate products.",
    outcome: "A dashboard your team can check without building a report by hand each week.",
    icon: ChartColumn,
    relatedHref: "/services/custom-software",
    relatedLabel: "Custom Software",
  },
  {
    id: "digital-transformation",
    title: "Digital transformation",
    summary: "Move from paper, chat, and spreadsheets to a website, app, or internal system customers and staff can actually use.",
    problem: "The business still depends on manual steps that do not scale as demand grows.",
    outcome: "A launched digital product or internal tool that fits the first real workflows, then can grow.",
    icon: Layers,
    relatedHref: "/services/web-development",
    relatedLabel: "Web Development",
  },
];
