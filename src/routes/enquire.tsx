import { createFileRoute } from "@tanstack/react-router";

import trekImg from "@/assets/card-trek.jpg";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { useSiteContent } from "@/components/site/use-site-content";

export const Route = createFileRoute("/enquire")({
  head: () => ({
    meta: [
      { title: "Enquire — MITESH" },
      { name: "description", content: "Ask MITESH about guiding, special projects or speaking." },
      { property: "og:title", content: "Enquire — MITESH" },
      { property: "og:description", content: "Ask about guiding, special projects or speaking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Enquire,
});

function Enquire() {
  const content = useSiteContent();
  return (
    <>
      <PageHero {...content.enquire.hero} image={content.enquire.hero.imageUrl || trekImg} />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {content.enquire.types.map((type) => (
            <article key={type.id} className="border-t-2 border-gold bg-surface p-8">
              <h2 className="text-2xl font-semibold">{type.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{type.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 max-w-3xl">
          <h2 className="mb-8 text-4xl font-semibold">
            {content.enquire.form.heading}{" "}
            <span className="text-gold">{content.enquire.form.accent}</span>
          </h2>
          <EnquiryForm copy={content.enquire.form} />
        </div>
      </section>
    </>
  );
}
