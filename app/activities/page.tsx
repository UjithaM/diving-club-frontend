import type { Metadata } from "next";
import { getExperiences } from "@/lib/api/experiences";
import ActivitiesGrid from "@/components/activities/ActivitiesGrid";
import type { ItemList, WithContext } from "schema-dts";
import { safeJsonLd } from "@/lib/jsonld";
import { fromPrice, money } from "@/lib/money";

import PageHero from "@/components/ui/PageHero";
import Waterline from "@/components/illustrations/Waterline";
import CtaBand, { BandLink, WhatsAppButton } from "@/components/ui/CtaBand";

export async function generateMetadata(): Promise<Metadata> {
  // Same call as the page — Next's Data Cache dedupes it to one request.
  const experiences = await getExperiences().catch(() => []);
  const from = (slug: string) => fromPrice(experiences.find((e) => e.slug === slug));
  const title = "Water Activities in Trincomalee";
  const description = `Water activities in Trincomalee: snorkeling${from("snorkeling-tour")}, whale watching${from("whale-watching")}, fun dives${from("fun-dive")} and jet skiing. Small groups, all equipment included.`;
  return {
    title,
    description,
    alternates: { canonical: "https://divingclub.lk/activities" },
    openGraph: { title, description, url: "https://divingclub.lk/activities" },
  };
}

export default async function ActivitiesPage() {
  const experiences = await getExperiences();
  // ponytail: compares raw numbers, so it assumes every activity is in one currency (they are).
  const cheapest = [...experiences].sort((a, b) => a.price - b.price)[0];

  const itemListJsonLd: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Water Activities | Diving Club Trincomalee",
    numberOfItems: experiences.length,
    itemListElement: experiences.map((exp, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "TouristAttraction",
        name: exp.name,
        description: exp.description,
        url: `https://divingclub.lk/activities/${exp.slug}`,
        offers: {
          "@type": "Offer",
          price: exp.price,
          priceCurrency: exp.currency,
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(itemListJsonLd) }}
      />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Activities" }]}
        notes="No experience needed · Trincomalee"
        title={<>Water Activities in Trincomalee</>}
        lead={<>Whether you&apos;ve never seen a tank before or you&apos;re logging your hundredth dive, there&apos;s something in Trincomalee&apos;s waters waiting for you.</>}
        stats={[
          { value: String(experiences.length), label: "Activities" },
          ...(cheapest ? [{ value: `From ${money(cheapest.price, cheapest.currency)}`, label: "Starting price" }] : []),
          { value: "All ages", label: "From age 4+" },
          { value: "Small groups", label: "Personal attention" },
        ]}
      />
      <Waterline from="surface" to="shallow" />

      {/* Grid */}
      <ActivitiesGrid experiences={experiences} />

      <CtaBand
        notes="Need guidance?"
        title={<>Not sure which activity to pick?</>}
        body={<p>Give us a call and we&apos;ll match you to the right experience, whether it&apos;s your first time in the ocean or you&apos;re chasing blue whales.</p>}
      >
        <WhatsAppButton>0743 945 010</WhatsAppButton>
        <BandLink href="/contact">Send a message →</BandLink>
      </CtaBand>
    </>
  );
}
