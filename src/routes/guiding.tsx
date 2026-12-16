import { createFileRoute } from "@tanstack/react-router";

import summitImg from "@/assets/card-summit.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { PageHero } from "@/components/site/PageHero";
import { approach, expeditions } from "@/lib/site-content";

export const Route = createFileRoute("/guiding")({
  head: () => ({
    meta: [
      { title: "Guiding — MITESH" },
      { name: "description", content: "Private one-to-one guiding on Himalayan peaks, ridges and high passes with MITESH." },
      { property: "og:title", content: "Guiding — MITESH" },
      { property: "og:description", content: "Private one-to-one guiding on Himalayan peaks, ridges and high passes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guiding,
});

function Guiding() {
  return (
    <>
      <PageHero
        eyebrow="Guiding"
        title="Private expeditions,"
        accent="planned around you"
        intro="Choose the kind of climb that calls to you. We build the route, the schedule and the team to match."
        image={summitImg}
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expeditions.map((item) => (
            <article key={item.title}>
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                width={1152}
                height={1440}
                className="aspect-[4/5] w-full object-cover"
              />
              <h2 className="mt-5 text-2xl font-semibold">{item.title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-24 text-4xl font-semibold sm:text-5xl">
          Our <span className="text-gold">approach</span>
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {approach.map((item) => (
            <article key={item.title} className="border-t-2 border-gold bg-surface p-8">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16">
          <ArrowLink to="/enquire">Start an enquiry</ArrowLink>
        </div>
      </section>
    </>
  );
}
