import { Link } from "@tanstack/react-router";

import { navItems } from "@/lib/site-content";

import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="text-4xl font-semibold leading-tight sm:text-6xl">
          Find your <span className="text-gold">next summit</span>
        </p>
        <div className="mt-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Logo />
          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-10 text-xs text-muted-foreground">© MITESH. All rights reserved.</p>
      </div>
    </footer>
  );
}
