import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { useSiteContent } from "./use-site-content";
import { Logo } from "./Logo";

export function SiteHeader() {
  const { brand, navigation } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`absolute inset-x-0 top-0 z-40 md:fixed md:transition-[background-color,border-color,box-shadow] md:duration-300 ${
        isScrolled
          ? "md:border-y md:border-neutral-200 md:bg-white/95 md:shadow-sm md:backdrop-blur"
          : "md:border-y md:border-transparent"
      }`}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" aria-label={`${brand.logoAlt} home`}>
          {isScrolled ? (
            <Logo
              src={brand.logoUrl}
              alt={brand.logoAlt}
              className="h-auto w-44 sm:w-48 md:brightness-0"
            />
          ) : (
            <Logo src={brand.logoUrl} alt={brand.logoAlt} />
          )}
        </Link>
        <nav className="hidden items-center gap-12 md:flex" aria-label="Main">
          {navigation.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className={`text-[17px] font-medium transition-colors hover:text-gold ${
                isScrolled ? "text-foreground/90 md:text-neutral-800" : "text-foreground/90"
              }`}
              activeProps={{ className: "text-gold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="flex size-11 items-center justify-center text-foreground md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-7" />
          </SheetTrigger>
          <SheetContent side="right" className="border-border bg-background">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav className="mt-12 flex flex-col gap-6 px-6" aria-label="Mobile">
              {navigation.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-semibold text-foreground"
                  activeProps={{ className: "text-gold" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
