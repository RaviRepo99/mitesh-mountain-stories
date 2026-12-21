import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import trekImg from "@/assets/card-trek.jpg";
import { getPublicSiteContent } from "@/lib/site-content.functions";

export const Route = createFileRoute("/projects")({
  loader: () => getPublicSiteContent(),
  head: () => ({
    meta: [
      { title: "Trek Experiences — MITESH" },
      {
        name: "description",
        content: "First-hand trek and mountaineering experiences from the Himalaya with MITESH.",
      },
      { property: "og:title", content: "Trek Experiences — MITESH" },
      {
        property: "og:description",
        content: "Stories from the trails and high peaks of the Himalaya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrekExperiences,
});

function TrekExperiences() {
  const content = Route.useLoaderData();
  const experiences = content.experiences;

  return (
    <>
      <PageHero
        eyebrow="The expedition journal"
        title="On the trail,"
        accent="in the mountains"
        intro={content.experienceIntro}
        image={trekImg}
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-12 flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Miles, moments, mountains
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
              Stories from <span className="text-gold">the Himalaya</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Personal field notes on the routes, people and lessons that stay with you long after the
            descent.
          </p>
        </div>

        {experiences.length > 0 ? (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience) => (
              <article key={experience.id} className="group">
                <div className="overflow-hidden bg-surface">
                  <img
                    src={experience.imageUrl || trekImg}
                    alt={experience.imageAlt || experience.title}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  {[experience.location, experience.period].filter(Boolean).join(" · ")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">{experience.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{experience.summary}</p>
                <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-border py-3 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  {[
                    ["Highest point", experience.altitude],
                    ["Duration", experience.duration],
                    ["Grade", experience.difficulty],
                  ]
                    .filter(([, value]) => value)
                    .map(([label, value]) => (
                      <div key={label}>
                        <dt className="sr-only">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                </dl>
                <p className="mt-5 whitespace-pre-line text-sm leading-7 text-foreground/85">
                  {experience.story}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-8 border border-border bg-surface p-8 sm:grid-cols-[1fr_auto] sm:items-center sm:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                A journal in the making
              </p>
              <h3 className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
                The best stories begin with a real journey.
              </h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Trek and mountaineering experiences will appear here as they are added. Until then,
                let’s start planning your own time in the Himalaya.
              </p>
            </div>
            <Link
              to="/enquire"
              className="inline-flex min-h-11 items-center justify-center border border-gold px-5 text-sm font-semibold uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
            >
              Plan a trek
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
