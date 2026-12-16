import { createFileRoute } from "@tanstack/react-router";

import trekImg from "@/assets/card-trek.jpg";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";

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

const types = [
  { title: "Guiding enquiry", text: "Tell us the peak or trek you have in mind and your experience so far." },
  { title: "Project enquiry", text: "Share the brief, crew size and dates for your shoot or special project." },
  { title: "Speaking enquiry", text: "Let us know the event, audience and the date you are planning for." },
] as const;

function Enquire() {
  return (
    <>
      <PageHero
        eyebrow="Enquire"
        title="Let's plan"
        accent="your climb"
        intro="Every expedition starts with a conversation. Here is what helps us give you a useful answer."
        image={trekImg}
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {types.map((t) => (
            <article key={t.title} className="border-t-2 border-gold bg-surface p-8">
              <h2 className="text-2xl font-semibold">{t.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 max-w-3xl">
          <h2 className="mb-8 text-4xl font-semibold">
            Send <span className="text-gold">an enquiry</span>
          </h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
