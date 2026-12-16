import { createFileRoute } from "@tanstack/react-router";

import guideImg from "@/assets/feature-guide.jpg";
import ridgeImg from "@/assets/card-ridge.jpg";
import { FeatureRow } from "@/components/site/FeatureRow";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MITESH" },
      { name: "description", content: "Meet Mitesh, Himalayan expedition leader and private mountain guide." },
      { property: "og:title", content: "About — MITESH" },
      { property: "og:description", content: "Meet Mitesh, Himalayan expedition leader and private mountain guide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { title: "Preparation", text: "Summits are earned in the months before the climb begins." },
  { title: "Honesty", text: "Clear advice on what you are ready for, and what comes next." },
  { title: "Respect", text: "For the mountain, the people who live beneath it and the team beside you." },
] as const;

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A life spent"
        accent="in the high mountains"
        intro="Mitesh leads small, personal expeditions across the Himalaya, built on careful planning and a calm head when it matters."
        image={ridgeImg}
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <FeatureRow
          image={guideImg}
          alt="Guide checking a climber's harness on a snow slope"
          title="Guiding that stays"
          accent="personal"
          body="Rather than large groups, each climb is planned for one person and their own ambition. That means a pace that suits you, decisions made together and a guide who knows exactly how you are doing."
          to="/guiding"
        />
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <article key={v.title} className="border-t-2 border-gold bg-surface p-8">
              <h2 className="text-2xl font-semibold">{v.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{v.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
