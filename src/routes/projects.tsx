import { createFileRoute } from "@tanstack/react-router";

import campImg from "@/assets/card-camp.jpg";
import filmImg from "@/assets/feature-film.jpg";
import icefallImg from "@/assets/feature-icefall.jpg";
import { FeatureRow } from "@/components/site/FeatureRow";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — MITESH" },
      { name: "description", content: "High-altitude support for film crews, brands and special projects in the Himalaya." },
      { property: "og:title", content: "Projects — MITESH" },
      { property: "og:description", content: "High-altitude support for film crews, brands and special projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Big ideas,"
        accent="taken to altitude"
        intro="When a story, a product or a team needs to reach somewhere remote and high, we handle the mountain so you can focus on the work."
        image={campImg}
      />
      <section className="mx-auto flex max-w-7xl flex-col gap-28 px-6 py-24 lg:px-10">
        <FeatureRow
          image={filmImg}
          alt="Camera operator filming mountains at sunset"
          title="Film and"
          accent="production support"
          body="Location planning, permits, camp logistics and rope safety for crews of any size, so cameras can roll where few people ever stand."
          to="/enquire"
        />
        <FeatureRow
          flip
          image={icefallImg}
          alt="Climbers crossing a ladder in an icefall"
          title="Special"
          accent="projects"
          body="Brand expeditions, team challenges and one-off objectives, scoped carefully and led by people who know the terrain."
          to="/enquire"
        />
      </section>
    </>
  );
}
