import { money } from "@/lib/money";
import defaults from "@/lib/data/seo-defaults.json";
import type { PageFaq, SeoFields } from "@/lib/types";

type Item = SeoFields & {
  slug: string;
  name: string;
  description: string;
  price?: number;
  currency?: string;
};

type Defaults = { h1?: string; metaTitle?: string; metaDescription?: string; faqs?: PageFaq[] };

/**
 * Title, description, heading and FAQs for a course, activity or dive site. What the admin typed
 * wins, then seo-defaults.json, then the item's own name. The live price goes on here so that
 * nobody types one into an SEO field.
 *
 * ponytail: the JSON repeats what the backend migration put in the admin. It still supplies every
 * `h1`, and all of Pigeon Island until that site is added and filled in. After that, only the h1s
 * need to stay. While the FAQs are here, clearing them all in the admin brings these ones back.
 */
export function seoFor(kind: keyof typeof defaults, item: Item) {
  const d = (defaults[kind] as Record<string, Defaults>)[item.slug] ?? {};
  const text = item.metaDescription || d.metaDescription || firstWords(item.description, 140);

  return {
    title: item.metaTitle || d.metaTitle || `${item.name} in Trincomalee`,
    description: item.price ? `${text} From ${money(item.price, item.currency)}.` : text,
    h1: d.h1 ?? `${item.name} in Trincomalee`,
    faqs: item.faqs?.length ? item.faqs : (d.faqs ?? []),
  };
}

function firstWords(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

/** "2 days" → "P2D", "2 hours" → "PT2H", "30 min" → "PT30M"; undefined for anything else. */
export function isoDuration(text: string): string | undefined {
  const [, n, unit] = text.match(/^(\d+) (day|hour|min)/) ?? [];
  if (!n) return undefined;
  return unit === "day" ? `P${n}D` : unit === "hour" ? `PT${n}H` : `PT${n}M`;
}
