import { createFileRoute } from "@tanstack/react-router";

import talkImg from "@/assets/feature-talk.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { PageHero } from "@/components/site/PageHero";
import { useSiteContent } from "@/components/site/use-site-content";

export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: "Speaking — MITESH" },
      {
        name: "description",
        content: "Book Mitesh to speak about leadership, teamwork and decisions made at altitude.",
      },
      { property: "og:title", content: "Speaking — MITESH" },
      {
        property: "og:description",
        content: "Talks on leadership, teamwork and decisions made at altitude.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Speaking,
});

function Speaking() {
  const content = useSiteContent();
  return (
    <>
      <PageHero {...content.speaking.hero} image={content.speaking.hero.imageUrl || talkImg} />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {content.speaking.topics.map((topic) => (
            <article key={topic.id} className="border-t-2 border-gold bg-surface p-8">
              <h2 className="text-2xl font-semibold">{topic.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{topic.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16">
          <ArrowLink to="/enquire">{content.speaking.ctaLabel}</ArrowLink>
        </div>
      </section>
    </>
  );
}
