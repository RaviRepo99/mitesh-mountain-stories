import { createFileRoute } from "@tanstack/react-router";

import talkImg from "@/assets/feature-talk.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: "Speaking — MITESH" },
      { name: "description", content: "Book Mitesh to speak about leadership, teamwork and decisions made at altitude." },
      { property: "og:title", content: "Speaking — MITESH" },
      { property: "og:description", content: "Talks on leadership, teamwork and decisions made at altitude." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Speaking,
});

const topics = [
  { title: "Leading under pressure", text: "What thin air teaches about clear decisions and trust." },
  { title: "Building a team", text: "How small crews carry big goals, one rope-length at a time." },
  { title: "Knowing when to turn back", text: "Why the bravest call on a mountain is often the quiet one." },
] as const;

function Speaking() {
  return (
    <>
      <PageHero
        eyebrow="Speaking"
        title="Stories from"
        accent="the high places"
        intro="Talks for companies, schools and events, drawn from real days on real mountains."
        image={talkImg}
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {topics.map((t) => (
            <article key={t.title} className="border-t-2 border-gold bg-surface p-8">
              <h2 className="text-2xl font-semibold">{t.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16">
          <ArrowLink to="/enquire">Book a talk</ArrowLink>
        </div>
      </section>
    </>
  );
}
