import type { Metadata } from "next";
import GuideArticle, { A, H3, P } from "@/components/ui/GuideArticle";
import { getCourses } from "@/lib/api/courses";
import { getDiveSites } from "@/lib/api/dive-sites";
import { getExperiences } from "@/lib/api/experiences";
import { fromPrice } from "@/lib/money";

const TITLE = "Scuba Diving in Trincomalee";
const DESCRIPTION =
  "Scuba diving in Trincomalee from people who dive it every day: the best sites, when to come, PADI courses, prices, and how to get here.";
const META_TITLE = "Scuba Diving in Trincomalee: Sites, Season & Prices";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://divingclub.lk/scuba-diving-in-trincomalee" },
  openGraph: { title: META_TITLE, description: DESCRIPTION, url: "https://divingclub.lk/scuba-diving-in-trincomalee" },
};

export default async function DivingInTrincomalee() {
  const [courses, experiences, sites] = await Promise.all([
    getCourses().catch(() => []),
    getExperiences().catch(() => []),
    getDiveSites().catch(() => []),
  ]);
  const course = (slug: string) => fromPrice(courses.find((c) => c.slug === slug));
  const activity = (slug: string) => fromPrice(experiences.find((e) => e.slug === slug));
  // The dive site page only exists while the site is active in the admin; the blog post always does.
  const pigeonIsland = sites.some((s) => s.slug === "pigeon-island")
    ? "/dive-sites/pigeon-island"
    : "/blog/pigeon-island-snorkeling-diving-guide";

  return (
    <GuideArticle
      path="/scuba-diving-in-trincomalee"
      title={TITLE}
      description={DESCRIPTION}
      updatedAt="2026-12-26"
      notes="East Coast · Sri Lanka · May–October"
      lead="Scuba diving in Trincomalee means warm water, short boat rides, and a rock wall with Hindu statues sitting in the coral. We've been diving here since 2010 and we still like going to work. This is what we'd tell a friend who was planning a trip."
      sections={[
        {
          id: "why-trincomalee",
          heading: "Why dive in Trincomalee?",
          body: (
            <>
              <P>
                Trinco, as everyone here calls it, sits on one of the world&apos;s great natural harbours, on Sri Lanka&apos;s northeast coast. From our base at Sandy Cove the nearest reef is eight minutes away by boat. You spend your morning diving, not travelling.
              </P>
              <P>
                What people like most is the mix. In a few days you can do a gentle coral garden, a temple wall, an underwater heap of old anchors and cannons, and a deep seamount. The boats aren&apos;t crowded and neither are the reefs.
              </P>
            </>
          ),
        },
        {
          id: "when-to-dive-in-trincomalee",
          heading: "When to dive in Trincomalee",
          body: (
            <>
              <P>
                The diving season runs from <strong>May to October</strong>. June to September is usually the calmest stretch, with visibility somewhere between 10 and 20 m and better on a good day. May and October can be lovely too, with the odd rough day thrown in.
              </P>
              <P>
                From November the northeast monsoon stirs up the sea and we stop diving. If those are your dates, look at the south coast instead. Our <A href="/scuba-diving-in-sri-lanka">guide to diving in Sri Lanka</A> explains which coast works when.
              </P>
              <P>
                <A href="/activities/whale-watching">Whale watching in Trincomalee</A> runs on its own calendar, from March to June. Come in May or June and you can do both.
              </P>
            </>
          ),
        },
        {
          id: "top-dive-sites-in-trincomalee",
          heading: "The best dive sites in Trincomalee",
          body: (
            <>
              <H3>Swami Rock (8–22 m)</H3>
              <P>
                The one everybody remembers. You drop in below Koneswaram temple and find Hindu statues resting on the rock, half covered in coral. Hawksbill turtles like the cracks in the wall. <A href="/dive-sites/swami-rock">More about Swami Rock</A>
              </P>
              <H3>Coral Garden (6–12 m)</H3>
              <P>
                Calm, shallow and close, so it&apos;s where most first dives happen. Don&apos;t skip it because it&apos;s easy, though. Parrotfish will feed right in front of you. <A href="/dive-sites/coral-garden">More about Coral Garden</A>
              </P>
              <H3>Navy Museum (12–18 m)</H3>
              <P>
                Not a museum at all, but a sandy patch scattered with anchors, chains, cannons and propellers, now thick with coral. Bring a camera. <A href="/dive-sites/navy-museum">More about the Navy Museum dive</A>
              </P>
              <H3>North Reef (5–22 m)</H3>
              <P>
                A big reef that suits mixed groups. New divers stay up in the hard coral while others go down to the sea fans. <A href="/dive-sites/north-reef">More about North Reef</A>
              </P>
              <H3>Klathipa Deep (28–40 m)</H3>
              <P>
                For Advanced divers only. It&apos;s a rocky seamount with barracuda, napoleon wrasse, and sometimes a proper current. Best from June to September. <A href="/dive-sites/klathipa-deep">More about Klathipa Deep</A>
              </P>
              <H3>Pigeon Island</H3>
              <P>
                A small national park off Nilaveli with shallow coral and blacktip reef sharks. It&apos;s good for divers and even better for snorkelers. There&apos;s a separate park ticket, so ask us about it when you book. <A href={pigeonIsland}>More about Pigeon Island</A>
              </P>
              <P>
                People often ask us about HMS Hermes. She&apos;s off Batticaloa, not Trincomalee, and she&apos;s a technical dive, so we don&apos;t run trips there. <A href="/blog/hms-hermes-history-world-war-2">The story of HMS Hermes</A> is still well worth a read.
              </P>
            </>
          ),
        },
        {
          id: "padi-courses-in-trincomalee",
          heading: "Your first dive, or your next course",
          body: (
            <>
              <P>
                <strong>Never dived?</strong> Start with <A href="/courses/discover-scuba-diving">Discover Scuba Diving</A>
                {course("discover-scuba-diving")}. It&apos;s one relaxed dive with an instructor beside you, about two hours all in.
              </P>
              <P>
                <strong>Want to get certified?</strong> The <A href="/courses/open-water-diver">PADI Open Water course</A>
                {course("open-water-diver")} takes two days here if you do the online theory before you arrive. Add a third if you like to take your time.
              </P>
              <P>
                <strong>Already certified?</strong> Join a <A href="/activities/fun-dive">guided fun dive</A>
                {activity("fun-dive")}, go down after dark on a <A href="/activities/night-dive">night dive</A>, or take <A href="/courses/advanced-open-water">Advanced Open Water</A> and see Klathipa Deep.
              </P>
            </>
          ),
        },
        {
          id: "non-divers",
          heading: "Travelling with someone who doesn't dive?",
          body: (
            <P>
              They won&apos;t be bored. There&apos;s <A href="/activities/snorkeling-tour">snorkeling in Trincomalee</A>, a <A href="/activities/jet-ski">jet ski ride along the coast</A>, and a town full of temples, beaches and forts. We&apos;ve put together a list of <A href="/blog/trincomalee-travel-guide-diving-holiday">places to visit in Trincomalee</A> for the dry half of your day.
            </P>
          ),
        },
        {
          id: "getting-to-trincomalee",
          heading: "Getting to Trincomalee",
          body: (
            <>
              <P>
                From Colombo it&apos;s six to seven hours by road. Lots of people break the drive at Sigiriya or Dambulla, which are on the way. There&apos;s a direct train from Colombo Fort, by day or overnight. Reserve early in season, because the good seats go. Small domestic flights land at China Bay, just outside town, if you&apos;re short of time.
              </P>
              <P>
                We&apos;re at 74/9, Sandy Cove, close to Trincomalee town. Uppuveli and Nilaveli, the main beach areas, are a short drive north. Send us a message and we&apos;ll tell you what time to be here and how to find us.
              </P>
            </>
          ),
        },
        {
          id: "water-conditions",
          heading: "What the water's like",
          body: (
            <>
              <P>
                Warm. Expect 27–30°C through the season. A 3 mm wetsuit suits most people, and we supply one with every course and dive.
              </P>
              <P>
                Currents are usually light to moderate. Some sites pick up more than others, so we check on the day and brief you before you get in. If the sea isn&apos;t right, we&apos;ll change the site or the day. We&apos;d rather move your dive than run a bad one.
              </P>
            </>
          ),
        },
      ]}
      faqs={[
        { question: "Is Trincomalee good for beginner divers?", answer: "Yes. Coral Garden is shallow, sheltered and only eight minutes from our base, so it's a gentle place for a first dive. You can join from age 10 with no certification." },
        { question: "How deep can you dive in Trincomalee?", answer: "First-time divers stay above 12 m, Open Water divers go to 18 m, and Advanced divers to 30 m. Klathipa Deep goes on to 40 m for divers with the Deep specialty." },
        { question: "What marine life will I see?", answer: "Turtles, parrotfish, morays, lionfish and schools of snapper are regulars. Blacktip reef sharks live around Pigeon Island, and barracuda and napoleon wrasse show up at Klathipa Deep." },
        { question: "Do I need to bring my own dive gear?", answer: "No. All equipment is included in our courses and fun dives. You're welcome to bring your own mask or computer if you prefer." },
      ]}
      ctas={[
        { eyebrow: "Explore", label: "All dive sites", href: "/dive-sites" },
        { eyebrow: "Book", label: "PADI courses", href: "/courses" },
      ]}
    />
  );
}
