import type { Metadata } from "next";
import { getCourses } from "@/lib/api/courses";
import CourseGrid from "@/components/courses/CourseGrid";
import type { ItemList, WithContext } from "schema-dts";
import { safeJsonLd } from "@/lib/jsonld";
import { fromPrice, money } from "@/lib/money";
import PageHero from "@/components/ui/PageHero";
import CtaBand, { BandLink, WhatsAppButton } from "@/components/ui/CtaBand";
import Waterline from "@/components/illustrations/Waterline";

const ENTRY_COURSE = "discover-scuba-diving";

export async function generateMetadata(): Promise<Metadata> {
  // Same call as the page — Next's Data Cache dedupes it to one request.
  const courses = await getCourses().catch(() => []);
  const price = fromPrice(courses.find((c) => c.slug === ENTRY_COURSE));
  const title = "PADI Courses in Trincomalee, Sri Lanka";
  const description = `PADI courses in Trincomalee, Sri Lanka, from a first try dive${price} to Open Water, Advanced, Rescue and Divemaster. Small groups, all equipment included.`;
  return {
    title,
    description,
    alternates: { canonical: "https://divingclub.lk/courses" },
    openGraph: { title, description, url: "https://divingclub.lk/courses" },
  };
}

export default async function CoursesPage() {
  const courses = await getCourses();
  const entry = courses.find((c) => c.slug === ENTRY_COURSE);

  const itemListJsonLd: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PADI Scuba Diving Courses | Diving Club Trincomalee",
    numberOfItems: courses.length,
    itemListElement: courses.map((course, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.description,
        url: `https://divingclub.lk/courses/${course.slug}`,
        provider: {
          "@type": "Organization",
          name: "Diving Club",
          url: "https://divingclub.lk",
        },
        offers: {
          "@type": "Offer",
          price: course.price,
          priceCurrency: course.currency,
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
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
        notes="PADI Certified · Trincomalee"
        title="PADI Courses in Trincomalee"
        lead={
          <>
            From your very first breath underwater to your Divemaster certification. All of it here, in
            Trincomalee&apos;s warm, crystal-clear water.
          </>
        }
        stats={[
          { value: String(courses.length), label: "Courses" },
          { value: "All levels", label: "Beginner to Pro" },
          ...(entry ? [{ value: `From ${money(entry.price, entry.currency)}`, label: "First try dive" }] : []),
          { value: "186", label: "Countries cert. valid" },
        ]}
      />
      <Waterline from="surface" to="shallow" />

      {/* Filter + grid */}
      <CourseGrid courses={courses} />

      {/* Bottom CTA */}
      <CtaBand
        notes="Need guidance?"
        title="Not sure which course to start with?"
        body={
          <p>
            Drop us a call and we&apos;ll figure out the right fit, whether you&apos;ve never seen a tank before
            or you&apos;re working towards your Divemaster.
          </p>
        }
      >
        <WhatsAppButton>0743 945 010</WhatsAppButton>
        <BandLink href="/contact">Send a message →</BandLink>
      </CtaBand>
    </>
  );
}
