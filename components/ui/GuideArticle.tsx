import Link from "next/link";
import type { Article, BreadcrumbList, FAQPage, WithContext } from "schema-dts";
import FaqAccordion from "@/components/ui/FaqAccordion";
import PageHero from "@/components/ui/PageHero";
import { safeJsonLd } from "@/lib/jsonld";
import type { PageFaq } from "@/lib/types";

interface GuideArticleProps {
  /** "/scuba-diving-in-trincomalee" */
  path: string;
  title: string;
  description: string;
  notes: string;
  lead: string;
  updatedAt: string;
  sections: { id: string; heading: string; body: React.ReactNode }[];
  faqs: PageFaq[];
  ctas: [GuideCta, GuideCta];
}

interface GuideCta {
  eyebrow: string;
  label: string;
  href: string;
}

/** The two long guide pages: hero, side navigation, sections, FAQs, and their structured data. */
export default function GuideArticle({ path, title, description, notes, lead, updatedAt, sections, faqs, ctas }: GuideArticleProps) {
  const url = `https://divingclub.lk${path}`;
  const org = { "@type": "Organization", name: "Diving Club", url: "https://divingclub.lk" } as const;

  const articleJsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    dateModified: updatedAt,
    author: org,
    publisher: org,
  };
  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, item: { "@id": "https://divingclub.lk", name: "Home" } },
      { "@type": "ListItem", position: 2, item: { "@id": url, name: title } },
    ],
  };
  const faqJsonLd: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {[articleJsonLd, breadcrumbJsonLd, faqJsonLd].map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />
      ))}

      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: title }]} notes={notes} title={title} lead={lead} art="turtle" />

      <article className="zone-surface py-12 lg:py-20 px-5 sm:px-8 border-t-2 border-charcoal-sea/10">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Sections" className="hidden lg:block lg:sticky lg:top-24 lg:self-start border-l-2 border-shallow-water pl-2">
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-[8px] px-3 py-2 text-sm font-semibold hover:bg-shallow-water/15 transition-colors">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-[68ch]">
            {sections.map((s) => (
              <div key={s.id} className="reveal mt-14 first:mt-0 [&_strong]:text-charcoal-sea">
                <h2 id={s.id} className="scroll-mt-24 text-[1.75rem] lg:text-[2.25rem] leading-[1.05] tracking-[-0.02em] font-extrabold mb-5">
                  {s.heading}
                </h2>
                {s.body}
              </div>
            ))}

            <div className="reveal mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ctas.map((cta, i) => (
                <Link
                  key={cta.href}
                  href={cta.href}
                  className={`flex flex-col gap-2 rounded-[18px] p-6 transition-[background-color,translate] hover:-translate-y-1 ${i === 0 ? "zone-deep" : "bg-action text-action-ink hover:bg-action-hover"}`}
                >
                  <span className={`text-label uppercase font-semibold ${i === 0 ? "text-sunrise" : ""}`}>{cta.eyebrow}</span>
                  <span className="text-sub font-extrabold">{cta.label} →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FaqAccordion zone="shallow" faqs={faqs} heading="Quick answers" />
    </>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-charcoal-sea/85 text-[1.0625rem] leading-[1.75] mb-4">{children}</p>;
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sub font-extrabold mb-3 mt-10 pt-6 border-t border-charcoal-sea/15">{children}</h3>;
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-coral-deep underline underline-offset-4 decoration-2 decoration-tropic-coral/40 hover:decoration-coral-deep">
      {children}
    </Link>
  );
}
