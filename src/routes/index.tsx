import { createFileRoute } from "@tanstack/react-router";

import filmImg from "@/assets/feature-film.jpg";
import guideImg from "@/assets/feature-guide.jpg";
import icefallImg from "@/assets/feature-icefall.jpg";
import heroVideo from "@/assets/hero-loop.mp4";
import heroImg from "@/assets/hero.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { FeatureRow } from "@/components/site/FeatureRow";
import { approach, expeditions, journal } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MITESH — Himalayan expeditions and private guiding" },
      {
        name: "description",
        content:
          "Climb the Himalaya with MITESH: one-to-one guiding, high-altitude expeditions and support for film crews.",
      },
      { property: "og:title", content: "MITESH — Himalayan expeditions and private guiding" },
      {
        property: "og:description",
        content: "One-to-one guiding, high-altitude expeditions and support for film crews.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-screen items-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroImg}
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <img
          src={heroImg}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-30 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-background/60" />
        <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-40 lg:px-10">
          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] sm:text-7xl lg:text-[5.25rem]">
            Go higher than you ever believed you could, alongside{" "}
            <span className="text-gold">Mitesh</span>
          </h1>
          <div className="mt-10">
            <ArrowLink to="/guiding">Plan your expedition</ArrowLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <p className="text-2xl font-light leading-relaxed text-foreground/90 sm:text-3xl">
          Private, one-to-one guiding on the great peaks of the Himalaya, and dependable leadership
          for crews and brands with work to do where the air is thin.
        </p>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-4xl font-semibold sm:text-6xl">
            Latest <span className="text-gold">updates</span>
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {journal.map((post) => (
              <article key={post.title}>
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[3/2] w-full object-cover"
                />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {post.tag}
                </p>
                <h3 className="mt-3 text-xl font-medium leading-snug">{post.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <h2 className="text-4xl font-semibold sm:text-6xl">
          Explore our <span className="text-gold">guiding services</span>
        </h2>
        <p className="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Private guiding
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expeditions.map((item) => (
            <article key={item.title} className="group relative isolate overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                width={1152}
                height={1440}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Our approach
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((item) => (
            <article key={item.title} className="border-t-2 border-gold bg-surface p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface py-28">
        <figure className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <blockquote className="text-3xl font-light leading-snug sm:text-5xl">
            The mountain rewards patience, preparation and a steady mind.
          </blockquote>
          <figcaption className="mt-10">
            <p className="text-lg font-semibold text-gold">Mitesh</p>
            <p className="mt-1 text-sm uppercase tracking-[0.18em] text-muted-foreground">
              Expedition leader
            </p>
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-28 px-6 py-28 lg:px-10">
        <FeatureRow
          image={guideImg}
          alt="Guide checking a climber's harness on a snow slope"
          title="One-to-one guiding,"
          accent="our way of climbing"
          body="Every expedition is built around a single climber. You set the goal; we shape the route, the pace and the team so that your guide's full attention stays on you."
          to="/guiding"
        />
        <FeatureRow
          flip
          image={filmImg}
          alt="Camera operator filming mountains at sunset"
          title="High-altitude support for"
          accent="film and brands"
          body="Planning, permits, porters and rope teams for photographers, film units and product shoots that need to work safely far above base camp."
          to="/projects"
        />
        <FeatureRow
          image={icefallImg}
          alt="Climbers crossing a ladder in an icefall"
          title="Stand on"
          accent="the roof of the world"
          body="From the first training plan to the final ridge, we prepare you for the biggest climb of your life and stay with you every step of the way."
          to="/enquire"
        />
      </section>
    </>
  );
}
