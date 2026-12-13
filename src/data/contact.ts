import { getServicePage, servicePages } from "@/data/service-pages";
import { services } from "@/data/services";

/** Options for the "Service Required" field, in the order they are shown. */
export const serviceOptions: string[] = [
  ...servicePages.map((page) => page.title),
  "UI/UX & Product Design",
  "Other",
];

/** Map a ?service=<id or slug> query value to a service option (used to pre-select). */
export function serviceOptionFromId(id: string | undefined): string | undefined {
  if (!id) return undefined;

  const landing = getServicePage(id);
  if (landing) return landing.title;

  const service = services.find((item) => item.id === id);
  if (!service) return undefined;

  if (service.pageHref?.startsWith("/services/")) {
    const slug = service.pageHref.slice("/services/".length);
    return getServicePage(slug)?.title ?? service.title;
  }

  return serviceOptions.includes(service.title) ? service.title : undefined;
}
