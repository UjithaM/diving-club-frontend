import type { Metadata } from "next";
import { getHome } from "@/lib/api/home";
import { getCourses } from "@/lib/api/courses";
import { getDiveSites } from "@/lib/api/dive-sites";
import type { Course } from "@/lib/types";
import { fromPrice, money } from "@/lib/money";
import { getGalleryImages } from "@/lib/api/gallery";
import type { FAQPage, TouristAttraction, WithContext } from "schema-dts";
import { safeJsonLd } from "@/lib/jsonld";
import HeroSection from "@/components/home/HeroSection";
import PromoSection from "@/components/home/PromoSection";
import { getActivePromotions } from "@/lib/api/promotions";
import { isLive } from "@/lib/discount";
import StatsSection from "@/components/home/StatsSection";
import FeaturedExperiencesSection from "@/components/home/FeaturedExperiencesSection";
import FeaturedCoursesSection from "@/components/home/FeaturedCoursesSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import DiveSitesSection from "@/components/home/DiveSitesSection";
import GoogleReviewsSection from "@/components/ui/GoogleReviewsSection";
import GallerySection from "@/components/home/GallerySection";
import ContactCtaSection from "@/components/home/ContactCtaSection";
import Waterline from "@/components/illustrations/Waterline";

const HOME_TITLE = "Scuba Diving Trincomalee | PADI Courses & Dive Experiences | Diving Club";

export async function generateMetadata(): Promise<Metadata> {
  // Layout already makes this call; Next's Data Cache dedupes it.
  const courses = await getCourses().catch(() => []);
  const from = (slug: string) => fromPrice(courses.find((c) => c.slug === slug));
  const description = `Scuba diving in Trincomalee with a PADI-certified team. Open Water${from("open-water-diver")}, try diving${from("discover-scuba-diving")}. Small groups, all equipment included.`;
  return {
    title: HOME_TITLE,
    description,
    alternates: { canonical: "https://divingclub.lk" },
    openGraph: {
      title: HOME_TITLE,
      description,
      url: "https://divingclub.lk",
      images: [
        {
          url: "/images/og-home.jpg",
          width: 1200,
          height: 630,
          alt: "Coral reefs and crystal-clear water in Trincomalee, Sri Lanka",
        },
      ],
    },
  };
}

const touristAttractionJsonLd: WithContext<TouristAttraction> = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  name: "Trincomalee Dive Sites: Swami Rock, Coral Garden, Klathipa Deep",
  description:
    "Scuba diving sites in Trincomalee, Sri Lanka, including coral reefs, drop-offs, and the statues below Koneswaram temple.",
  touristType: ["Scuba Divers", "Snorkelers", "Marine Life Enthusiasts"],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 8.5874,
    longitude: 81.2152,
  },
  isAccessibleForFree: false,
  availableLanguage: ["English"],
};

const buildFaqJsonLd = (openWater?: Course): WithContext<FAQPage> => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need experience to go scuba diving in Trincomalee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You can start with Discover Scuba Diving, which needs no experience. A PADI-certified instructor is with you throughout your first underwater dive.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a PADI Open Water course cost in Sri Lanka?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Our PADI Open Water Diver course in Trincomalee ${openWater ? `costs ${money(openWater.price, openWater.currency)}, including` : "includes"} all equipment, confined-water sessions, four open-water dives, and your certification card.`,
      },
    },
    {
      "@type": "Question",
      name: "What is the best time to see blue whales in Trincomalee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our whale watching trips run from March to June. March and April are usually the best months for blue whales off Trincomalee.",
      },
    },
  ],
});

export default async function HomePage() {
  const [home, courses, diveSites, galleryImages, allPromotions] = await Promise.all([
    getHome(),
    getCourses().catch(() => []),
    getDiveSites().catch(() => []),
    getGalleryImages().catch(() => []),
    getActivePromotions().catch(() => []),
  ]);
  // The list is cached for an hour, so drop a deal whose book-by moment has passed since.
  // A server component renders once per cache fill, so this is "when this HTML was made" —
  // exactly what the countdown needs for a first paint that matches hydration.
  // eslint-disable-next-line react-hooks/purity
  const serverNow = Date.now();
  const promotions = allPromotions.filter((p) => isLive(p, serverNow));

  // /api/home already orders these featured → popular → sort_order.
  const featuredCourses = home.courses.slice(0, 3);
  const featuredExperiences = home.activities.slice(0, 3);
  const featuredDiveSites = home.diveSites.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(touristAttractionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildFaqJsonLd(courses.find((c) => c.slug === "open-water-diver"))) }}
      />
      <HeroSection />
      <PromoSection promotions={promotions} serverNow={serverNow} />
      <StatsSection diveSites={diveSites.length} courses={courses.length} />
      <FeaturedExperiencesSection experiences={featuredExperiences} promotions={promotions} />
      <Waterline from="surface" to="shallow" />
      <FeaturedCoursesSection courses={featuredCourses} promotions={promotions} />
      <WhyChooseUsSection />
      <DiveSitesSection sites={featuredDiveSites} />
      <GoogleReviewsSection zone="deep" depth={14} />
      <GallerySection images={galleryImages} />
      <ContactCtaSection />
    </>
  );
}
