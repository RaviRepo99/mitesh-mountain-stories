import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import guideImg from "@/assets/feature-guide.jpg";
import icefallImg from "@/assets/feature-icefall.jpg";
import trekImg from "@/assets/card-trek.jpg";
import heroVideoDesktop from "@/assets/homepage-hero-desktop.mp4";
import heroVideoMobile from "@/assets/homepage-hero-mobile.mp4";
import heroPosterDesktop from "@/assets/homepage-hero-poster.jpg";
import heroPosterMobile from "@/assets/homepage-hero-poster-mobile.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { FeatureRow } from "@/components/site/FeatureRow";
import { getPublicSiteContent } from "@/lib/site-content.functions";
import { approach, expeditions } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  loader: () => getPublicSiteContent(),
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
  const content = Route.useLoaderData();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [showVideoPlayButton, setShowVideoPlayButton] = useState(false);

  const playHeroVideo = useCallback(async () => {
    const video = heroVideoRef.current;
    if (!video || !video.paused) return;

    try {
      await video.play();
      setShowVideoPlayButton(false);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setShowVideoPlayButton(true);
        return;
      }

      console.error("Homepage hero video playback failed", error);
      setShowVideoPlayButton(true);
    }
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const resumePlayback = () => {
      if (document.visibilityState === "visible" && video.paused) {
        void playHeroVideo();
      }
    };

    resumePlayback();
    video.addEventListener("canplay", resumePlayback);
    document.addEventListener("visibilitychange", resumePlayback);
    window.addEventListener("pageshow", resumePlayback);

    return () => {
      video.removeEventListener("canplay", resumePlayback);
      document.removeEventListener("visibilitychange", resumePlayback);
      window.removeEventListener("pageshow", resumePlayback);
    };
  }, [playHeroVideo]);

  return (
    <>
      <section className="relative isolate flex min-h-screen items-center overflow-hidden">
        <picture className="absolute inset-0 -z-30" aria-hidden="true">
          <source media="(max-width: 639px)" srcSet={heroPosterMobile} />
          <img
            src={heroPosterDesktop}
            alt=""
            fetchPriority="high"
            width={1600}
            height={900}
            className="size-full object-cover object-[center_38%] sm:object-center"
          />
        </picture>
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={heroPosterDesktop}
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover object-[center_38%] motion-reduce:hidden sm:object-center"
        >
          <source src={heroVideoMobile} type="video/mp4" media="(max-width: 639px)" />
          <source src={heroVideoDesktop} type="video/mp4" />
        </video>
        {showVideoPlayButton ? (
          <button
            type="button"
            onClick={() => void playHeroVideo()}
            className="absolute bottom-6 right-6 z-10 rounded-full border border-white/60 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur"
          >
            Tap to play video
          </button>
        ) : null}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/45 via-transparent to-transparent" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/40 via-background/10 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background/60 via-background/15 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-32 sm:pb-16 sm:pt-40 lg:px-10 lg:pb-20">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold sm:text-sm sm:tracking-[0.24em]">
            Himalayan expeditions · Nepal
          </p>
          <h1 className="mt-5 max-w-5xl text-left text-balance text-[clamp(2rem,8.5vw,5.25rem)] font-semibold leading-[1.05] tracking-tight">
            {content.homeHeadline} <span className="text-gold">{content.homeAccent}</span>
          </h1>
          <div className="mt-8 sm:mt-10">
            <ArrowLink to="/enquire">Submit Inquiry</ArrowLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <p className="text-2xl font-light leading-relaxed text-foreground/90 sm:text-3xl">
          {content.homeIntro}
        </p>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                The expedition journal
              </p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-6xl">
                From the <span className="text-gold">mountains</span>
              </h2>
            </div>
            <ArrowLink to="/projects">All trek experiences</ArrowLink>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {content.experiences.slice(0, 3).map((experience) => (
              <article key={experience.id}>
                <img
                  src={experience.imageUrl || trekImg}
                  alt={experience.imageAlt || experience.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[3/2] w-full object-cover"
                />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {[experience.location, experience.period].filter(Boolean).join(" · ")}
                </p>
                <h3 className="mt-3 text-xl font-medium leading-snug">{experience.title}</h3>
                <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">
                  {experience.summary}
                </p>
              </article>
            ))}
            {content.experiences.length === 0 ? (
              <div className="border border-border bg-background p-8 md:col-span-3 md:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Notes from the trail
                </p>
                <h3 className="mt-4 max-w-2xl text-2xl font-medium sm:text-3xl">
                  The next story starts with your own mountain experience.
                </h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                  Visit the trek journal to explore the mountains, or get in touch to plan an
                  expedition.
                </p>
                <div className="mt-6">
                  <ArrowLink to="/enquire">Plan an expedition</ArrowLink>
                </div>
              </div>
            ) : null}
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
          image={trekImg}
          alt="Stone trail with prayer flags above a green Himalayan valley"
          title="Every mountain leaves"
          accent="a story worth telling"
          body="Explore first-hand trek and mountaineering experiences, from the first steps on the trail to the quiet moment above the clouds."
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
