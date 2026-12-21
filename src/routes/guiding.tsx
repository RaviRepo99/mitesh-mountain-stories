import { createFileRoute } from "@tanstack/react-router";

import summitImg from "@/assets/card-summit.jpg";
import ridgeImg from "@/assets/card-ridge.jpg";
import trekImg from "@/assets/card-trek.jpg";
import campImg from "@/assets/card-camp.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { PageHero } from "@/components/site/PageHero";
import { useSiteContent } from "@/components/site/use-site-content";

export const Route = createFileRoute("/guiding")({
  head: () => ({
    meta: [
      { title: "Guiding — MITESH" },
      {
        name: "description",
        content:
          "Private one-to-one guiding on Himalayan peaks, ridges and high passes with MITESH.",
      },
      { property: "og:title", content: "Guiding — MITESH" },
      {
        property: "og:description",
        content: "Private one-to-one guiding on Himalayan peaks, ridges and high passes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guiding,
});

function Guiding() {
  const content = useSiteContent();
  return (
    <>
      <PageHero {...content.guiding.hero} image={content.guiding.hero.imageUrl || summitImg} />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.guiding.expeditions.map((item, index) => (
            <article key={item.id}>
              <img
                src={item.imageUrl || [summitImg, ridgeImg, trekImg, campImg][index % 4]!}
                alt={item.imageAlt || item.title}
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
          {content.guiding.approachHeading}{" "}
          <span className="text-gold">{content.guiding.approachAccent}</span>
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {content.guiding.approach.map((item) => (
            <article key={item.id} className="border-t-2 border-gold bg-surface p-8">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16">
          <ArrowLink to="/enquire">{content.guiding.ctaLabel}</ArrowLink>
        </div>
      </section>
    </>
  );
}
