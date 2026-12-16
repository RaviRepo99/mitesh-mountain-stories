import { Link, type LinkProps } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function ArrowLink({ to, children }: { to: NonNullable<LinkProps["to"]>; children: string }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.14em] text-foreground"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-gold text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
        <ChevronRight className="size-5" />
      </span>
      {children}
    </Link>
  );
}
