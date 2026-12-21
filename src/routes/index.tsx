import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import guideImg from "@/assets/feature-guide.jpg";
import icefallImg from "@/assets/feature-icefall.jpg";
import summitImg from "@/assets/card-summit.jpg";
import ridgeImg from "@/assets/card-ridge.jpg";
import campImg from "@/assets/card-camp.jpg";
import trekImg from "@/assets/card-trek.jpg";
import heroVideoDesktop from "@/assets/homepage-hero-desktop.mp4";
import heroVideoMobile from "@/assets/homepage-hero-mobile.mp4";
import heroPosterDesktop from "@/assets/homepage-hero-poster.jpg";
import heroPosterMobile from "@/assets/homepage-hero-poster-mobile.jpg";
import { ArrowLink } from "@/components/site/ArrowLink";
import { FeatureRow } from "@/components/site/FeatureRow";
import { useSiteContent } from "@/components/site/use-site-content";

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
  const content = useSiteContent();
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
          <source
            media="(max-width: 639px)"
            srcSet={content.home.heroImageUrl || heroPosterMobile}
          />
          <img
            src={content.home.heroImageUrl || heroPosterDesktop}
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
          poster={content.home.heroImageUrl || heroPosterDesktop}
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
            {content.home.videoPlayLabel}
          </button>
        ) : null}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/45 via-transparent to-transparent" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/40 via-background/10 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background/60 via-background/15 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-32 sm:pb-16 sm:pt-40 lg:px-10 lg:pb-20">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold sm:text-sm sm:tracking-[0.24em]">
            {content.home.heroEyebrow}
          </p>
          <h1 className="mt-5 max-w-5xl text-left text-balance text-[clamp(2rem,8.5vw,5.25rem)] font-semibold leading-[1.05] tracking-tight">
            {content.home.headline} <span className="text-gold">{content.home.accent}</span>
          </h1>
          <div className="mt-8 sm:mt-10">
            <ArrowLink to="/enquire">{content.enquire.form.submitLabel}</ArrowLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <p className="text-2xl font-light leading-relaxed text-foreground/90 sm:text-3xl">
          {content.home.intro}
        </p>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {content.home.journalEyebrow}
              </p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-6xl">
                {content.home.journalTitle}{" "}
                <span className="text-gold">{content.home.journalAccent}</span>
              </h2>
            </div>
            <ArrowLink to="/projects">{content.home.journalLinkLabel}</ArrowLink>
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
                  {content.home.journalEmptyEyebrow}
                </p>
                <h3 className="mt-4 max-w-2xl text-2xl font-medium sm:text-3xl">
                  {content.home.journalEmptyTitle}
                </h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                  {content.home.journalEmptyText}
                </p>
                <div className="mt-6">
                  <ArrowLink to="/enquire">{content.home.journalEmptyLinkLabel}</ArrowLink>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <h2 className="text-4xl font-semibold sm:text-6xl">
          {content.home.guidingHeading}{" "}
          <span className="text-gold">{content.home.guidingAccent}</span>
        </h2>
        <p className="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {content.home.guidingEyebrow}
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.guiding.expeditions.map((item, index) => (
            <article key={item.id} className="group relative isolate overflow-hidden">
              <img
                src={item.imageUrl || [summitImg, ridgeImg, trekImg, campImg][index % 4]!}
                alt={item.imageAlt || item.title}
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
          {content.home.approachEyebrow}
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.guiding.approach.map((item) => (
            <article key={item.id} className="border-t-2 border-gold bg-surface p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface py-28">
        <figure className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <blockquote className="text-3xl font-light leading-snug sm:text-5xl">
            {content.home.quote}
          </blockquote>
          <figcaption className="mt-10">
            <p className="text-lg font-semibold text-gold">{content.home.quoteAttribution}</p>
            <p className="mt-1 text-sm uppercase tracking-[0.18em] text-muted-foreground">
              {content.home.quoteRole}
            </p>
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-28 px-6 py-28 lg:px-10">
        {content.home.features.map((feature, index) => (
          <FeatureRow
            key={feature.id}
            flip={index % 2 === 1}
            image={feature.imageUrl || [guideImg, trekImg, icefallImg][index % 3]!}
            alt={feature.imageAlt}
            title={feature.title}
            accent={feature.accent}
            body={feature.body}
            to={feature.linkTo}
            linkLabel={feature.linkLabel}
          />
        ))}
      </section>
    </>
  );
}
