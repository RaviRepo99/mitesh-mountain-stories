export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={image}
        alt=""
        fetchPriority="high"
        width={1536}
        height={1024}
        className="absolute inset-0 -z-20 size-full object-cover grayscale"
      />
      <div className="absolute inset-0 -z-10 bg-background/75" />
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-48 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.05] sm:text-7xl">
          {title} <span className="text-gold">{accent}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85">{intro}</p>
      </div>
    </section>
  );
}
