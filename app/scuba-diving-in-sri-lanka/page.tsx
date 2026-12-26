import type { Metadata } from "next";
import GuideArticle, { A, H3, P } from "@/components/ui/GuideArticle";
import { getCourses } from "@/lib/api/courses";
import { getExperiences } from "@/lib/api/experiences";
import { fromPrice } from "@/lib/money";

const TITLE = "Scuba Diving in Sri Lanka";
const DESCRIPTION =
  "Scuba diving in Sri Lanka, explained by a local dive team: which coast to pick for your dates, what you'll see, PADI courses, and what it costs.";
const META_TITLE = "Scuba Diving in Sri Lanka: Where, When and Prices";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://divingclub.lk/scuba-diving-in-sri-lanka" },
  openGraph: { title: META_TITLE, description: DESCRIPTION, url: "https://divingclub.lk/scuba-diving-in-sri-lanka" },
};

export default async function DivingInSriLanka() {
  const [courses, experiences] = await Promise.all([getCourses().catch(() => []), getExperiences().catch(() => [])]);
  const course = (slug: string) => fromPrice(courses.find((c) => c.slug === slug));
  const activity = (slug: string) => fromPrice(experiences.find((e) => e.slug === slug));

  return (
    <GuideArticle
      path="/scuba-diving-in-sri-lanka"
      title={TITLE}
      description={DESCRIPTION}
      updatedAt="2026-12-26"
      notes="Sri Lanka · Indian Ocean"
      lead="Scuba diving in Sri Lanka works nearly all year, because when one coast is rough the other is usually calm. The water is warm, the reefs are close to shore, and you won't be queuing behind three other boats. Here's how to pick the right coast for your dates."
      sections={[
        {
          id: "why-dive-in-sri-lanka",
          heading: "Why dive in Sri Lanka?",
          body: (
            <>
              <P>
                Most divers flying through this part of the world think of the Maldives or Thailand first. We get it. But Sri Lanka has a few things going for it that people only find out once they&apos;re here.
              </P>
              <P>
                The sea stays around 27–30°C, so a thin wetsuit is plenty. On our coast most sites are a short boat ride away, some under ten minutes. You see turtles, reef sharks, morays, and clouds of reef fish on ordinary dives. And between March and June, blue whales swim past the east coast.
              </P>
              <P>
                The other reason is the rest of your holiday. You can be on a reef in the morning and at a clifftop temple by late afternoon. Not many dive destinations give you that.
              </P>
            </>
          ),
        },
        {
          id: "best-time-to-dive-in-sri-lanka",
          heading: "Best time to dive in Sri Lanka",
          body: (
            <>
              <P>
                Sri Lanka gets two monsoons, one on each side. So the right question isn&apos;t only <strong>when</strong> to come. It&apos;s <strong>which coast</strong> to choose for the dates you have.
              </P>
              <H3>East coast (Trincomalee): May to October</H3>
              <P>
                This is our side. The sea settles in May and is usually at its calmest from June to September. If you&apos;re coming in the European summer holidays, dive here. Our <A href="/blog/best-time-to-dive-trincomalee">month-by-month guide to Trincomalee</A> goes into detail.
              </P>
              <H3>South and west coast (Hikkaduwa, Unawatuna): November to April</H3>
              <P>
                The south takes over when the east closes. It&apos;s closer to Colombo and easy to add to a beach trip. Mirissa, on the same coast, is the winter base for whale watching. If you can&apos;t decide, we&apos;ve written an honest <A href="/blog/diving-trincomalee-vs-hikkaduwa">Trincomalee and Hikkaduwa comparison</A>.
              </P>
            </>
          ),
        },
        {
          id: "where-to-dive-in-sri-lanka",
          heading: "Where to dive in Sri Lanka",
          body: (
            <>
              <P>
                <strong>Trincomalee</strong> is the pick for reefs and variety: a rock wall under a temple, shallow coral for beginners, and a deep seamount for advanced divers. We&apos;ve covered it properly in our guide to <A href="/scuba-diving-in-trincomalee">scuba diving in Trincomalee</A>.
              </P>
              <P>
                <strong>Batticaloa and Passikudah</strong>, further down the east coast, are where Sri Lanka&apos;s most famous wreck lies. HMS Hermes, a Royal Navy aircraft carrier sunk in 1942, is a deep, technical dive off Batticaloa. We don&apos;t run trips to her, but we have written up <A href="/blog/hms-hermes-wreck-complete-guide">where HMS Hermes is and who can dive her</A>.
              </P>
              <P>
                <strong>Hikkaduwa and Unawatuna</strong> are the easygoing southern options, with shallow reefs and some older wrecks. <strong>Colombo</strong> has a string of wrecks offshore, better for divers with experience.
              </P>
            </>
          ),
        },
        {
          id: "marine-life-in-sri-lanka",
          heading: "What you'll see underwater",
          body: (
            <>
              <P>Nature doesn&apos;t take bookings, but this is a fair idea of what turns up on the east coast:</P>
              <ul className="space-y-3 mt-4">
                {[
                  ["Turtles", "Hawksbills and greens. If you do a few dives, you'll very likely meet one."],
                  ["Reef sharks", "Small blacktips around Pigeon Island. Shy, and gone quickly."],
                  ["Moray eels and lionfish", "On nearly every reef, once you learn where to look."],
                  ["Barracuda and napoleon wrasse", "At deeper sites like Klathipa Deep."],
                  ["Octopus", "Your best chance is on a night dive."],
                  ["Blue whales and spinner dolphins", "From the boat, not on a dive. March to June on the east coast."],
                ].map(([name, detail]) => (
                  <li key={name} className="flex items-start gap-3">
                    <span className="mt-2 w-2.5 h-2.5 rounded-full bg-shallow-water flex-shrink-0" />
                    <span className="text-charcoal-sea/85 text-body">
                      <strong className="font-semibold">{name}:</strong> {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ),
        },
        {
          id: "padi-courses-in-sri-lanka",
          heading: "Learning to dive in Sri Lanka",
          body: (
            <>
              <P>
                You don&apos;t need to arrive as a diver. If you&apos;re curious, <A href="/courses/discover-scuba-diving">Discover Scuba Diving</A> is one easy dive with an instructor next to you, and it takes about two hours.
              </P>
              <P>
                If you want the card, the <A href="/courses/open-water-diver">PADI Open Water course</A> takes two days with us once you&apos;ve finished the online theory at home. It lets you dive to 18 m with a buddy, here or anywhere else. Already certified? <A href="/courses/advanced-open-water">Advanced Open Water</A> takes you to 30 m.
              </P>
            </>
          ),
        },
        {
          id: "scuba-diving-in-sri-lanka-price",
          heading: "How much does scuba diving in Sri Lanka cost?",
          body: (
            <>
              <P>Prices differ between dive centres. These are ours in Trincomalee, per person, with gear included:</P>
              <ul className="space-y-3 mt-4 mb-4">
                {[
                  ["/courses/discover-scuba-diving", "First dive, no experience needed", course("discover-scuba-diving")],
                  ["/courses/open-water-diver", "PADI Open Water certification", course("open-water-diver")],
                  ["/activities/fun-dive", "Guided fun dive for certified divers", activity("fun-dive")],
                  ["/activities/snorkeling-tour", "Snorkeling tour by boat", activity("snorkeling-tour")],
                ].map(([href, label, price]) => (
                  <li key={href} className="flex items-start gap-3">
                    <span className="mt-2 w-2.5 h-2.5 rounded-full bg-shallow-water flex-shrink-0" />
                    <span className="text-charcoal-sea/85 text-body">
                      <A href={href}>{label}</A>
                      {price}
                    </span>
                  </li>
                ))}
              </ul>
              <P>
                When you compare prices, ask what&apos;s in them. Gear, boat, and the certification fee can all be extras somewhere else.
              </P>
            </>
          ),
        },
        {
          id: "practical-information",
          heading: "Before you go",
          body: (
            <>
              <P>
                <strong>Getting around:</strong> Trincomalee is six to seven hours from Colombo by road, or a direct train from Colombo Fort. There are also small domestic flights to China Bay, just outside Trincomalee, though seats are limited.
              </P>
              <P>
                <strong>Flying after diving:</strong> leave at least 18 hours between your last dive and your flight, and 24 is better. Plan a temple or beach day at the end.
              </P>
              <P>
                <strong>Health:</strong> you&apos;ll fill in a medical form before any course or first dive. If you have asthma, a heart condition, or anything you&apos;re unsure about, see your doctor before you travel. It saves disappointment on the day.
              </P>
              <P>
                <strong>Insurance:</strong> check that your travel policy covers scuba diving, and to what depth. Plenty don&apos;t.
              </P>
            </>
          ),
        },
      ]}
      faqs={[
        { question: "Is Sri Lanka good for scuba diving?", answer: "Yes. The water is warm, there's a coast in season for most of the year, and you can see turtles, reef sharks and healthy coral without long boat rides. Trincomalee is the main dive area on the east coast, and Hikkaduwa and Unawatuna are the best known in the south." },
        { question: "What is the best month for diving in Sri Lanka?", answer: "On the east coast, June to September is usually calmest. On the south coast, aim for December to March. Pick the coast to suit your dates and you'll be fine." },
        { question: "Can beginners dive in Sri Lanka?", answer: "Absolutely. You can try a supervised first dive from age 10 with no certification. You need to be comfortable in the water and pass a simple medical questionnaire." },
        { question: "Can I dive in Sri Lanka in December?", answer: "Yes, on the south and west coasts. The east coast, including Trincomalee, has rough seas then, and our season starts again in May." },
      ]}
      ctas={[
        { eyebrow: "East coast", label: "Diving in Trincomalee", href: "/scuba-diving-in-trincomalee" },
        { eyebrow: "Learn", label: "See our PADI courses", href: "/courses" },
      ]}
    />
  );
}
