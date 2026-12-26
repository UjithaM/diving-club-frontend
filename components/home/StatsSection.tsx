import Readout from "@/components/ui/Readout";

/** The instrument strip on the fold line, still at the surface. A 0 means the count didn't load, so it's left out. */
export default function StatsSection({ diveSites, courses }: { diveSites: number; courses: number }) {
  const stats = [
    { value: "15+", label: "Years in Business" },
    { value: "2,000+", label: "Divers Trained" },
    ...(diveSites ? [{ value: String(diveSites), label: "Dive Sites" }] : []),
    ...(courses ? [{ value: String(courses), label: "Courses" }] : []),
  ];

  return (
    <section className="hidden sm:block zone-surface px-5 sm:px-8 pt-2 pb-6 lg:pt-0 lg:pb-10" aria-label="Diving Club in numbers">
      <div className="max-w-6xl mx-auto">
        <Readout size="section" cells={stats} />
      </div>
    </section>
  );
}
