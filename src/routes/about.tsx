import { createFileRoute } from "@tanstack/react-router";

import guideImg from "@/assets/feature-guide.jpg";
import ridgeImg from "@/assets/card-ridge.jpg";
import { FeatureRow } from "@/components/site/FeatureRow";
import { PageHero } from "@/components/site/PageHero";
import { useSiteContent } from "@/components/site/use-site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MITESH" },
      {
        name: "description",
        content: "Meet Mitesh, Himalayan expedition leader and private mountain guide.",
      },
      { property: "og:title", content: "About — MITESH" },
      {
        property: "og:description",
        content: "Meet Mitesh, Himalayan expedition leader and private mountain guide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const content = useSiteContent();
  return (
    <>
      <PageHero {...content.about.hero} image={content.about.hero.imageUrl || ridgeImg} />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <FeatureRow
          image={content.about.feature.imageUrl || guideImg}
          alt={content.about.feature.imageAlt}
          title={content.about.feature.title}
          accent={content.about.feature.accent}
          body={content.about.feature.body}
          to={content.about.feature.linkTo}
          linkLabel={content.about.feature.linkLabel}
        />
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {content.about.values.map((value) => (
            <article key={value.id} className="border-t-2 border-gold bg-surface p-8">
              <h2 className="text-2xl font-semibold">{value.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{value.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
