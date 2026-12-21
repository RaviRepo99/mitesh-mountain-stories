import type { LinkProps } from "@tanstack/react-router";

import { ArrowLink } from "./ArrowLink";

export function FeatureRow({
  image,
  alt,
  title,
  accent,
  body,
  to,
  linkLabel = "Learn more",
  flip,
}: {
  image: string;
  alt: string;
  title: string;
  accent: string;
  body: string;
  to?: NonNullable<LinkProps["to"]>;
  linkLabel?: string;
  flip?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        width={1200}
        height={800}
        className={`aspect-[3/2] w-full object-cover ${flip ? "md:order-2" : ""}`}
      />
      <div>
        <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
          {title} <span className="text-gold">{accent}</span>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{body}</p>
        {to ? (
          <div className="mt-8">
            <ArrowLink to={to}>{linkLabel}</ArrowLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}
