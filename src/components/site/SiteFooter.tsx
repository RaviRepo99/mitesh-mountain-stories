import { Link } from "@tanstack/react-router";

import { useSiteContent } from "./use-site-content";
import { Logo } from "./Logo";

export function SiteFooter() {
  const { brand, footer, navigation } = useSiteContent();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="text-4xl font-semibold leading-tight sm:text-6xl">
          {footer.headline} <span className="text-gold">{footer.accent}</span>
        </p>
        <div className="mt-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Logo src={brand.logoUrl} alt={brand.logoAlt} />
          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
            {navigation.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-10 text-xs text-muted-foreground">{footer.copyright}</p>
      </div>
    </footer>
  );
}
